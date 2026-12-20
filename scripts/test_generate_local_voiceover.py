"""Offline regression tests for pauses, phonemizer routing and sample assembly."""

import unittest
from pathlib import Path
import sys
import tempfile
import types
from unittest.mock import patch

import numpy as np

from generate_local_voiceover import (
    main, narration_segments, phonemize_segments, synthesize_segments,
    validate_inline_phonemes,
)


class PauseTests(unittest.TestCase):
    def test_defaults_keep_full_text(self):
        text = "First sentence. Second sentence.\n\nNext paragraph."
        self.assertEqual(narration_segments(text), [text])

    def test_priorities_and_windows_blank_lines(self):
        text = 'First sentence. Second sentence.\r\n \r\nThird sentence.[pause:0.6]\n\nFourth sentence.'
        self.assertEqual(narration_segments(text, .8, .2),
                         ['First sentence.', .2, 'Second sentence.', .8,
                          'Third sentence.', .6, 'Fourth sentence.'])

    def test_zero_pause_overrides_defaults(self):
        self.assertEqual(narration_segments("First.\n\n[pause:0]\n\nSecond.", .8, .2),
                         ['First.', 0.0, 'Second.'])

    def test_hindi_and_abbreviations(self):
        self.assertEqual(narration_segments("पहला वाक्य। दूसरा वाक्य? फिर।", sentence_pause=.2),
                         ["पहला वाक्य।", .2, "दूसरा वाक्य?", .2, "फिर।"])
        self.assertEqual(narration_segments('Dr. Rao uses 3.14. "Got it?" Next.', sentence_pause=.2),
                         ['Dr. Rao uses 3.14.', .2, '"Got it?"', .2, 'Next.'])

    def test_invalid_durations_and_marker_only(self):
        for text in ["[pause:0.6]", "Text [pause:-1]", "Text [pause:nan]",
                     "Text [pause:61]", "Text [pause:]", "Text [pause:1"]:
            with self.subTest(text=text), self.assertRaises(ValueError):
                narration_segments(text)
        for seconds in [-1, 61, float("nan"), float("inf")]:
            with self.subTest(seconds=seconds), self.assertRaises(ValueError):
                narration_segments("Speech.", paragraph_pause=seconds)

    def test_exact_samples_including_leading_and_trailing_pauses(self):
        plan = narration_segments("[pause:.1] First.[pause:.2][pause:.3] Second.[pause:.4]")
        calls = []

        def synthesize(text):
            calls.append(text)
            return np.ones((1, 10), dtype=np.float32), 100

        samples, rate = synthesize_segments(plan, synthesize)
        self.assertEqual(rate, 100)
        self.assertEqual(calls, ["First.", "Second."])
        np.testing.assert_array_equal(samples, np.r_[np.zeros(10), np.ones(10),
                                      np.zeros(50), np.ones(10), np.zeros(40)])

    def test_sample_rate_mismatch(self):
        rates = iter([100, 200])
        with self.assertRaisesRegex(ValueError, "sample rate"):
            synthesize_segments(["One", .2, "Two"],
                                lambda _: (np.ones(10), next(rates)))

    def test_cli_both_engines(self):
        for model, voice in [("kokoro", "am_fenrir"), ("supertonic", "M5")]:
            with self.subTest(model=model), tempfile.TemporaryDirectory() as folder:
                calls = []
                writes = []

                class Kokoro:
                    def __init__(self, *args):
                        pass

                    def get_voices(self):
                        return ["am_fenrir"]

                    def create(self, text, **kwargs):
                        calls.append((text, kwargs))
                        return np.ones(10, dtype=np.float32), 100

                class TTS:
                    sample_rate = 100

                    def __init__(self, **kwargs):
                        pass

                    def get_voice_style(self, **kwargs):
                        return "style"

                    def synthesize(self, text, **kwargs):
                        calls.append((text, kwargs))
                        return np.ones((1, 10), dtype=np.float32), None

                def write(path, samples, rate):
                    writes.append((samples.copy(), rate))
                    Path(path).touch()

                source = Path(folder) / "input.txt"
                output = Path(folder) / "out.wav"
                source.write_text("First. Second.\n\n[pause:.4]\n\nThird.", encoding="utf-8")
                args = ["generate_local_voiceover.py", "--model", model, "--voice", voice,
                        "--input", str(source), "--output", str(output),
                        "--speed", ".9", "--paragraph-pause", ".8", "--sentence-pause", ".2"]
                fake_modules = {"kokoro_onnx": types.SimpleNamespace(Kokoro=Kokoro),
                                "supertonic": types.SimpleNamespace(TTS=TTS),
                                "soundfile": types.SimpleNamespace(write=write)}
                with patch.dict(sys.modules, fake_modules), patch.object(sys, "argv", args):
                    main()
                self.assertEqual([text for text, _ in calls], ["First.", "Second.", "Third."])
                self.assertTrue(all(kwargs["speed"] == .9 for _, kwargs in calls))
                self.assertTrue(output.exists())
                self.assertEqual(writes[0][1], 100)
                np.testing.assert_array_equal(writes[0][0], np.r_[np.ones(10), np.zeros(20),
                                              np.ones(10), np.zeros(40), np.ones(10)])



class MisakiTests(unittest.TestCase):
    def test_pronunciation_markup_survives_pause_splitting(self):
        text = "[pause](/pɔz/) and [Hello! World](/həlO wɜɹld/). Next.\n\n[pause:.6]\n\nEnd."
        validate_inline_phonemes(text, True)
        self.assertEqual(narration_segments(text, .8, .2),
                         ["[pause](/pɔz/) and [Hello! World](/həlO wɜɹld/).",
                          .2, "Next.", .6, "End."])

    def test_markup_rejected_without_misaki(self):
        with self.assertRaisesRegex(ValueError, "--phonemizer misaki"):
            validate_inline_phonemes("[Kokoro](/kˈOkəɹO/)", False)
        for bad in ["[word](/", "[word](/ /)", "[word](/phonemes)"]:
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                validate_inline_phonemes(bad, True)

    def test_phonemizes_only_speech(self):
        calls = []

        def g2p(text):
            calls.append(text)
            return "p", []

        self.assertEqual(phonemize_segments(["A", .6, "B"], g2p), ["p", .6, "p"])
        self.assertEqual(calls, ["A", "B"])
        with self.assertRaisesRegex(ValueError, "no phonemes"):
            phonemize_segments(["A"], lambda _: ("", []))

    def test_cli_misaki_with_pauses(self):
        with tempfile.TemporaryDirectory() as folder:
            calls, texts, writes = [], [], []

            class Kokoro:
                def __init__(self, *args):
                    pass

                def get_voices(self):
                    return ["am_fenrir"]

                def create(self, text, **kwargs):
                    calls.append((text, kwargs))
                    return np.ones(10, dtype=np.float32), 100

            def g2p(text):
                texts.append(text)
                return ("kˈOkəɹO." if text.startswith("[Kokoro]") else "nɛkst."), []

            def write(path, samples, rate):
                writes.append(samples.copy())
                Path(path).touch()

            source = Path(folder) / "input.txt"
            output = Path(folder) / "out.wav"
            source.write_text("[Kokoro](/kˈOkəɹO/).\n\n[pause:.6]\n\nNext.", encoding="utf-8")
            args = ["generate_local_voiceover.py", "--model", "kokoro", "--voice", "am_fenrir",
                    "--phonemizer", "misaki", "--language", "en", "--speed", ".9",
                    "--paragraph-pause", ".8", "--sentence-pause", ".2",
                    "--input", str(source), "--output", str(output)]
            modules = {"kokoro_onnx": types.SimpleNamespace(Kokoro=Kokoro),
                       "soundfile": types.SimpleNamespace(write=write)}
            with patch.dict(sys.modules, modules), patch.object(sys, "argv", args), \
                    patch("generate_local_voiceover.load_misaki", return_value=g2p):
                main()
            self.assertEqual(texts, ["[Kokoro](/kˈOkəɹO/).", "Next."])
            self.assertEqual([text for text, _ in calls], ["kˈOkəɹO.", "nɛkst."])
            for _, kwargs in calls:
                self.assertTrue(kwargs["is_phonemes"])
                self.assertEqual(kwargs["speed"], .9)
                self.assertEqual(kwargs["lang"], "en-us")
            np.testing.assert_array_equal(writes[0], np.r_[np.ones(10), np.zeros(60), np.ones(10)])

    def test_misaki_requires_english_kokoro(self):
        for model, lang in [("kokoro", "hi"), ("supertonic", "en")]:
            with self.subTest(model=model, lang=lang), \
                    patch.dict(sys.modules, {"soundfile": types.SimpleNamespace()}), \
                    patch.object(sys, "argv", ["generate_local_voiceover.py",
                        "--model", model, "--voice", "M5", "--language", lang,
                        "--phonemizer", "misaki", "--input", "unused.txt",
                        "--output", "unused.wav"]), \
                    patch("sys.stderr"), self.assertRaises(SystemExit) as exc:
                main()
            self.assertEqual(exc.exception.code, 2)


if __name__ == "__main__":
    unittest.main()
