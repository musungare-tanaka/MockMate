from faster_whisper import WhisperModel


class TranscriptionService : 

    def __init__(self):
        pass


    def load_model(self):
        print("Loading fast whisper model")

        self.model = WhisperModel(
        "base.en",
         device="cpu",
        compute_type="int8",
        local_files_only=True
        )

        print("Model loaded successfully!")


        # Convert audio into text
        segments, info = model.transcribe(
            "interview.wav",
            beam_size=5,
            word_timestamps=True,
            vad_filter=True
        )

        transcript = []


        # Extract transcription and timestamps
        for segment in segments:
            print(f"[{segment.start:.2f}s - {segment.end:.2f}s] {segment.text}")

            transcript.append(segment.text.strip())

            for word in segment.words or []:
                words.append({
                    "word": word.word.strip(),
                    "start": word.start,
                    "end": word.end,
                    "probability": word.probability
                })

        processing_time = time.perf_counter() - start_time

        # Prepare structured response
        result = {
            "transcript": " ".join(transcript),
            "duration_seconds": round(info.duration, 2),
            "processing_time_seconds": round(processing_time, 2),
            "word_count": len(words),
            "words": words
        }

        # Save results to JSON
        with open("transcript.json", "w") as file:
            json.dump(result, file, indent=4)

        print("\nFull Transcript:")
        print(result["transcript"])

        print("\nWord count:", result["word_count"])
        print("Audio duration:", result["duration_seconds"], "seconds")
        print("Processing time:", result["processing_time_seconds"], "seconds")

        print("\nTranscript saved successfully!")







