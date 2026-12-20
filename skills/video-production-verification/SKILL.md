# Verify a video before approval

## Confirm the narration voice that actually rendered

- Compare the voice returned by `/opt/hatch/bin/tts` with the voice you requested on every narration render, reading the returned `voice` field for a single voice and the `speakers` field for a script.

- Run a short synthesis test through the same production path before you name a chosen voice in a video package when that voice has not been confirmed on that path in the current production, because a voice can leave the catalog while old packages and plans still name it.

- Treat a returned voice that differs from the requested voice as a substitution, and do not label the package, the approval request or the finished video with the requested voice name.

- Stop before the final render when a substitution appears, tell the user which voice actually rendered and that the requested voice could not be produced on that path, and let the user choose an interim voice or a replacement from verified samples.

- Verify each replacement sample the same way before you present it, so a sample labelled with one voice name never plays another voice.

- Name a past video narration voice only from a recorded returned voice field, never from the plan or package that proposed it, and say the voice is unconfirmed when no such record exists.

## Check a long narration against its script

- Transcribe a long narration with WhisperX before you use it in a video, and compare the transcript word by word with the script.

- Cut any inserted line that is not in the script, and verify the cut with a fresh transcript before you render.

- Do not regenerate a long narration take to remove an inserted line, because regeneration can reproduce the same insertion.

- Record narration in one whole take for a daily video, and keep that take as the narration file.

- Treat a WhisperX tiny model transcript as a check for insertions and timing, not as exact Indonesian wording, because it can mishear names and words.

## Measure audio in the finished video

- Measure the finished audio level before approval, and boost the source audio by about 3 dB when a Remotion render drops it by that amount.

- Aim for a finished integrated loudness near minus 14 LUFS with peaks near minus 1 to minus 2 dB, and remeasure after any boost or normalisation.

- Lengthen the video when narration runs longer than the planned length, and do not speed up the narration to fit.

## Check on screen text in frames

- Check frames across the video for on screen text, and reduce the font size when text touches or passes the frame edge.

- Check the final frame for the call to action, and hold it long enough to read.

- Check that every video carries on screen text, not narration alone.

## Check character pose and occlusion in frames

- Show a short motion preview that includes a neutral idle pose before you lock a new fixed character or a new proportion variant, because a still pose can hide a rig fault that movement exposes.

- Check that idle hands hang beside the body, outside the torso silhouette, unless the scene intends a gathered, holding or pointing pose, and do not reuse rest hand defaults from a different proportion without checking them against the new torso width.

- Check a contact sheet across scenes for hands, props and cards hidden behind the head, hair or body, and move or resize the hidden element before the final render.

- After a rig correction, re-render a neutral still and an action still, check both, and record the corrected rig parameters in the model sheet so later videos reuse the corrected values.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Follow [Spoken Audio](/opt/muse/skills/spoken-audio/SKILL.md) for the synthesis commands and its speech reference when you choose or test a narration voice.

- Use a short test render to confirm audio level and text fit before a full render.

- Use a larger WhisperX model or [Transcribe Recordings](/opt/muse/skills/transcribe-recordings/SKILL.md) when tiny model wording is uncertain, and do not route subtitle work through a tool the user has retired.