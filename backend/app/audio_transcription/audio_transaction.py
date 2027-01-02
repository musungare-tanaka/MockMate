from pathlib import Path


class TranscriptionService:

    def __init__(self):
        self.model = None

    def _load_model(self):
        """Load the Whisper model only when needed."""

        if self.model is None:
            from faster_whisper import WhisperModel

            self.model = WhisperModel(
                "base.en",
                device="cpu",
                compute_type="int8",
                local_files_only=True
            )

    def transcribe_audio(self, audio_path: str) -> str:
        """Convert an audio recording into plain text."""

        audio_file = Path(audio_path)

        if not audio_file.is_file():
            raise FileNotFoundError(
                f"Audio file not found: {audio_path}"
            )

        self._load_model()

        segments, _ = self.model.transcribe(
            str(audio_file),
            beam_size=5,
            vad_filter=True
        )

        transcript = " ".join(
            segment.text.strip()
            for segment in segments
        )

        return transcript.strip()