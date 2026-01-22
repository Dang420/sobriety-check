// 1. Improved AI Model Initialization
async function initAI() {
    try {
        // Fetches the engine from the CDN
        const vision = await tasksVision.FilesetResolver.forVisionTasks(
            "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
        );

        // Creates the landmarker with specific stability options
        faceLandmarker = await tasksVision.FaceLandmarker.createFromOptions(vision, {
            baseOptions: { 
                modelAssetPath: "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task", 
                delegate: "GPU" 
            },
            runningMode: "VIDEO", 
            numFaces: 1, 
            refineLandmarks: true // REQUIRED for eye jitter tracking
        });

        // UI Update: Tells you it's actually ready
        startBtn.innerText = "SYSTEM READY: START SCAN";
        startBtn.style.backgroundColor = "#22d3ee"; // Cyan glow
        console.log("SoberCheck AI: Model Loaded Successfully.");

    } catch (error) {
        console.error("CRITICAL ERROR:", error);
        startBtn.innerText = "CONNECTION ERROR - REFRESH";
        startBtn.style.backgroundColor = "#ef4444"; // Red for error
    }
}
