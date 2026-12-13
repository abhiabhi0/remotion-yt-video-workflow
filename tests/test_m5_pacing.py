import unittest
from contextlib import redirect_stderr
from io import StringIO
from pathlib import Path
from tempfile import TemporaryDirectory

from scripts.generate_m5_v10 import CHUNK_LIMIT, auto_pace, narration_text, parse_args


class PacingTests(unittest.TestCase):
    def test_added_silence(self):
        args = ["--input", "script.txt", "--output", "test.wav"]
        self.assertEqual(parse_args(args).silence_duration, 0.15)
        for value in ("0", "0.1", "0.4"):
            parsed = parse_args(args + ["--silence-duration", value])
            self.assertEqual(parsed.silence_duration, float(value))
        for value in ("-1", "nan", "inf"):
            with self.subTest(value=value), redirect_stderr(StringIO()), self.assertRaises(SystemExit):
                parse_args(args + ["--silence-duration", value])

    def test_keep_words_quotes_and_paragraphs(self):
        text = 'Dr. Rao asked, “Why?”  She replied, “It’s 3.14.”\n\nWait.\nListen.'
        result = auto_pace(text)
        self.assertEqual(result, 'Dr. Rao asked, “Why?”\n\nShe replied, “It’s 3.14.”\n\nWait. Listen.')
        self.assertEqual(auto_pace(result), result)

    def test_long_sentence_prefers_clause(self):
        first = "A long thought " * 10 + "ends here,"
        second = "a second thought " * 10 + "follows."
        self.assertEqual(auto_pace(first + " " + second), first + "\n\n" + second)

    def test_unpunctuated_text_keeps_every_token(self):
        text = " ".join(f"part-{i}" for i in range(300))
        result = auto_pace(text)
        self.assertEqual(result.split(), text.split())
        self.assertLessEqual(max(map(len, result.splitlines())), CHUNK_LIMIT)

    def test_manual_override_and_stale_copy(self):
        with TemporaryDirectory() as folder:
            source = Path(folder) / "script.txt"
            manual = Path(folder) / "script-M5.txt"
            source.write_bytes(b"Why now? Look.")
            self.assertEqual(narration_text(source), "Why now?\n\nLook.")
            self.assertFalse(manual.exists())
            manual.write_bytes(b"Why now? Look.")
            self.assertEqual(narration_text(source), "Why now? Look.")
            manual.write_bytes(b"Why now! Look.")
            self.assertEqual(narration_text(source), "Why now?\n\nLook.")
            self.assertEqual(source.read_bytes(), b"Why now? Look.")
            self.assertEqual(manual.read_bytes(), b"Why now! Look.")
