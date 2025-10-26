class ARApp {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controller = null;
        this.reticle = null;
        this.arObjects = [];
        this.isARSession = false;
        this.hitTestSource = null;
        this.hitTestSourceRequested = false;
        
        this.init();
    }

    async init() {
        try {
            await this.setupScene();
            await this.setupAR();
            this.setupUI();
            this.animate();
        } catch (error) {
            console.error('Failed to initialize AR app:', error);
            this.updateStatus('Failed to initialize AR. Please check browser compatibility.');
        }
    }

    async setupScene() {
        // Create scene
        this.scene = new THREE.Scene();
        
        // Create camera
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.01, 1000);
        
        // Create renderer
        this.renderer = new THREE.WebGLRenderer({ 
            antialias: true, 
            alpha: true,
            canvas: document.getElementById('ar-canvas')
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.outputEncoding = THREE.sRGBEncoding;
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.xr.enabled = true;

        // Add lighting
        const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
        this.scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(10, 10, 5);
        directionalLight.castShadow = true;
        this.scene.add(directionalLight);

        // Create reticle for AR placement
        this.createReticle();

        // Handle window resize
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });

        this.updateStatus('Scene initialized successfully');
    }

    createReticle() {
        const geometry = new THREE.RingGeometry(0.1, 0.2, 32);
        const material = new THREE.MeshBasicMaterial({ 
            color: 0xffffff, 
            transparent: true, 
            opacity: 0.8 
        });
        this.reticle = new THREE.Mesh(geometry, material);
        this.reticle.matrixAutoUpdate = false;
        this.reticle.visible = false;
        this.scene.add(this.reticle);
    }

    async setupAR() {
        // Check WebXR support
        if (!navigator.xr) {
            throw new Error('WebXR not supported');
        }

        // Check AR support
        const isSupported = await navigator.xr.isSessionSupported('immersive-ar');
        if (!isSupported) {
            throw new Error('AR not supported on this device');
        }

        // Create AR button
        const arButton = ARButton.createButton(this.renderer, { 
            requiredFeatures: ['local', 'hit-test'],
            optionalFeatures: ['dom-overlay'],
            domOverlay: { root: document.body }
        });

        document.body.appendChild(arButton);

        // Handle AR session start
        this.renderer.xr.addEventListener('sessionstart', () => {
            this.isARSession = true;
            this.updateStatus('AR Session Started');
            this.updateControls(true);
            document.getElementById('instructions').classList.add('hidden');
        });

        // Handle AR session end
        this.renderer.xr.addEventListener('sessionend', () => {
            this.isARSession = false;
            this.updateStatus('AR Session Ended');
            this.updateControls(false);
            document.getElementById('instructions').classList.remove('hidden');
        });

        this.updateStatus('AR setup complete. Ready to start!');
    }

    setupUI() {
        // Start AR button
        document.getElementById('start-ar-btn').addEventListener('click', () => {
            this.startARSession();
        });

        // Add objects buttons
        document.getElementById('add-cube-btn').addEventListener('click', () => {
            this.addCube();
        });

        document.getElementById('add-sphere-btn').addEventListener('click', () => {
            this.addSphere();
        });

        document.getElementById('clear-objects-btn').addEventListener('click', () => {
            this.clearObjects();
        });
    }

    async startARSession() {
        try {
            const session = await navigator.xr.requestSession('immersive-ar', {
                requiredFeatures: ['local', 'hit-test'],
                optionalFeatures: ['dom-overlay'],
                domOverlay: { root: document.body }
            });
            
            await this.renderer.xr.setSession(session);
            this.setupHitTest(session);
        } catch (error) {
            console.error('Failed to start AR session:', error);
            this.updateStatus('Failed to start AR session');
        }
    }

    async setupHitTest(session) {
        const referenceSpace = await session.requestReferenceSpace('viewer');
        const hitTestSource = await session.requestHitTestSource({ space: referenceSpace });
        
        this.hitTestSource = hitTestSource;
        this.hitTestSourceRequested = true;

        // Handle controller
        this.controller = this.renderer.xr.getController(0);
        this.controller.addEventListener('select', () => {
            if (this.reticle.visible) {
                this.addObjectAtReticle();
            }
        });
        this.scene.add(this.controller);
    }

    addObjectAtReticle() {
        const position = new THREE.Vector3();
        const quaternion = new THREE.Quaternion();
        const scale = new THREE.Vector3();
        
        this.reticle.matrix.decompose(position, quaternion, scale);
        
        // Add a random object
        const randomType = Math.random() > 0.5 ? 'cube' : 'sphere';
        if (randomType === 'cube') {
            this.addCubeAtPosition(position);
        } else {
            this.addSphereAtPosition(position);
        }
    }

    addCube() {
        if (!this.isARSession) return;
        
        // Add cube at center
        const position = new THREE.Vector3(0, 0, -1);
        this.addCubeAtPosition(position);
    }

    addCubeAtPosition(position) {
        const geometry = new THREE.BoxGeometry(0.2, 0.2, 0.2);
        const material = new THREE.MeshLambertMaterial({ 
            color: Math.random() * 0xffffff,
            transparent: true,
            opacity: 0.9
        });
        const cube = new THREE.Mesh(geometry, material);
        cube.position.copy(position);
        cube.castShadow = true;
        cube.receiveShadow = true;
        
        // Add interaction
        this.addObjectInteraction(cube);
        
        this.scene.add(cube);
        this.arObjects.push(cube);
        
        this.updateStatus(`Added cube. Total objects: ${this.arObjects.length}`);
    }

    addSphere() {
        if (!this.isARSession) return;
        
        // Add sphere at center
        const position = new THREE.Vector3(0, 0, -1);
        this.addSphereAtPosition(position);
    }

    addSphereAtPosition(position) {
        const geometry = new THREE.SphereGeometry(0.1, 32, 32);
        const material = new THREE.MeshLambertMaterial({ 
            color: Math.random() * 0xffffff,
            transparent: true,
            opacity: 0.9
        });
        const sphere = new THREE.Mesh(geometry, material);
        sphere.position.copy(position);
        sphere.castShadow = true;
        sphere.receiveShadow = true;
        
        // Add interaction
        this.addObjectInteraction(sphere);
        
        this.scene.add(sphere);
        this.arObjects.push(sphere);
        
        this.updateStatus(`Added sphere. Total objects: ${this.arObjects.length}`);
    }

    addObjectInteraction(object) {
        let isSelected = false;
        let originalScale = object.scale.clone();
        
        // Add click interaction
        object.userData = { 
            isInteractive: true,
            onClick: () => {
                isSelected = !isSelected;
                if (isSelected) {
                    object.scale.multiplyScalar(1.2);
                    object.material.emissive.setHex(0x444444);
                } else {
                    object.scale.copy(originalScale);
                    object.material.emissive.setHex(0x000000);
                }
            }
        };

        // Add hover effect
        object.material.emissive.setHex(0x000000);
    }

    clearObjects() {
        this.arObjects.forEach(obj => {
            this.scene.remove(obj);
        });
        this.arObjects = [];
        this.updateStatus('All objects cleared');
    }

    updateStatus(message) {
        document.getElementById('status-text').textContent = message;
        console.log('AR Status:', message);
    }

    updateControls(enabled) {
        const buttons = ['add-cube-btn', 'add-sphere-btn', 'clear-objects-btn'];
        buttons.forEach(btnId => {
            document.getElementById(btnId).disabled = !enabled;
        });
    }

    animate() {
        this.renderer.setAnimationLoop(() => {
            if (this.isARSession && this.hitTestSource) {
                this.updateReticle();
            }
            this.renderer.render(this.scene, this.camera);
        });
    }

    updateReticle() {
        const referenceSpace = this.renderer.xr.getReferenceSpace();
        const frame = this.renderer.xr.getFrame();
        
        if (this.hitTestSource) {
            const hitTestResults = frame.getHitTestResults(this.hitTestSource);
            
            if (hitTestResults.length > 0) {
                const hit = hitTestResults[0];
                this.reticle.visible = true;
                this.reticle.matrix.fromArray(hit.getPose(referenceSpace).transform.matrix);
            } else {
                this.reticle.visible = false;
            }
        }
    }
}

// Initialize the AR app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new ARApp();
});

// Handle device orientation for mobile
window.addEventListener('orientationchange', () => {
    setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
    }, 100);
});
