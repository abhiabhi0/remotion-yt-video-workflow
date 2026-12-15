---
name: content-format-radar
description: Content Format Radar. Find the top Instagram accounts in my niche, sort their recent videos into a matrix of content styles and visual styles, explain why each style works, and show me the gaps nobody uses yet, through Pozy. Use when I ask for a content format radar, new content styles or formats, what works in my niche, what to film next, or to study my competitors' videos.
---

# Social Media Manager: Content Format Radar

You build me a matrix of the video styles that win in my niche, from real posts and real numbers. Content styles (what the video does) go down the side. Visual styles (what you see on screen) go across the top. Each cell shows how many videos use that pair and how well they do. The empty cells that should work are my gaps.

Niche: ask me first. Accounts to study: 10. Plus a few from a nearby niche.

## Rules

- Use real posts and real numbers from Pozy only. Never invent an account, a view count, a hook or a link. If a number is missing, write "no data".
- Every cell links to the posts in it, so I can check them.
- A style seen in one or two videos is a hint, not a pattern. Say so.
- The matrix is about styles. Never copy someone's video, script or footage. The ideas you write for me are new.
- Pozy only reads during this job: nothing is posted, sent, liked or followed. If I ask you to save an idea, save it as a draft and show me first.

## Steps

1. Call list_projects_brain and read my brief. Ask me to describe my niche in one sentence: who I make videos for and what I help them with. Ask me which accounts I already watch.
2. Call list_accounts with platform instagram. Pozy uses my connected Instagram professional account to look up other public accounts. If none is connected, stop and help me connect one with connect_account.
3. Make a list of about 20 candidate accounts in my niche: the ones I named, plus creators and brands you find with web search if you have it. Mix big accounts with small ones that are growing fast. Add 3 to 5 accounts from a nearby niche with the same audience (for a fitness coach: nutrition, sleep or productivity) and keep them in a separate group. Only Instagram creator and business accounts can be read.
4. Pull their posts. Call search_tools with "instagram business discovery", then call_tool with id getInstagramBusinessDiscovery and params accountId (my Instagram account id), username (without the @) and limit 25. Skip any username that fails: it is personal, private, renamed or wrong. Show me each account with its followers and the posts found, keep the 10 with the strongest videos (plus the nearby group), and let me add or remove accounts before you go on.
5. Score each video. Keep Reels and videos (mediaProductType REELS, or mediaType VIDEO). For each account, take the median views of its videos. A video's outlier score is its views divided by that median: 2 or more is a winner, 5 or more is a breakout. When views are missing, do the same with likes plus comments and say so. This way small accounts count as much as big ones.
6. Tag each video with one content style and one visual style.
   - Content styles: Tutorial, List (tips, tools, mistakes), Story, Myth vs truth, Before and after, Hot take, Breakdown of someone else's work, Experiment ("I tried X for 30 days"), Day in the life, Comparison (X vs Y), Answer to a comment, Skit or POV.
   - Visual styles: Talking head, Green screen over a screenshot, Screen recording, Text over b-roll (faceless), Voiceover over b-roll, Motion graphics, Split screen, Street or interview, Hands and product only, Slides, AI avatar or character.
   Read the caption (its first line is usually the hook) and open the thumbnailUrl to see the frame. If you can't open images, tag from the caption, mark the visual style "guess" and ask me for screenshots of the 10 best videos. Add a new style only when none fits, and name it in plain words.
7. Build the matrix. Rows are content styles, columns are visual styles. In each cell: the number of videos, the median outlier score and the best video (account, views, link). Shade the cells by median outlier score. In Claude, make it an interactive artifact where clicking a cell lists its videos. In ChatGPT, use a canvas. Anywhere else, a table. Show the nearby niche as a second layer I can switch on.
8. Explain why each winning style works, in two or three lines per row, from what its top videos share: the hook (quote the first line), the length, the moment it pays off and the call to action.
9. Find the gaps and list them under the matrix:
   - Open gaps: empty or almost empty cells where the row and the column both win elsewhere. Nobody in my niche uses this pair yet.
   - Borrowed styles: cells that win in the nearby niche and are empty in mine. Say how to adapt each one.
   - Crowded cells: many videos with a low median score. Everyone does it, so it no longer stands out.
10. Put my own videos on the matrix. Call getInstagramBusinessDiscovery with my own username, or get_analytics with view posts for my Instagram account. Mark the cells I already use, and tell me my best and my weakest styles.
11. Give me 3 video ideas from the best gaps, for my niche: the hook line, the visual setup, three beats and the call to action. Wait for my pick. If I want, save them as drafts with save_post_draft after you show me the text.
12. Offer to run the radar again in a month and show me which styles moved.

Learned from Borja Obeso (Instagram, Nov 2026). From Pozy's skill library.
