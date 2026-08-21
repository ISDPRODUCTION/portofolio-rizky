import * as THREE from 'three';
import { useScroll, Float, Text, Edges } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { MathUtils } from 'three';

// Opsi 2: Objek Tematik (Laptop/Layar Mengambang)
function FloatingScreen() {
    const groupRef = useRef();
    const screenRef = useRef();
    const scroll = useScroll();

    useFrame((state, delta) => {
        if (!groupRef.current) return;
        
        const offset = scroll.offset; // 0 to 1

        // Base float/breathing animation is handled by <Float> component
        
        // Scroll-based reactions (Colors and rotations)
        let targetRotY = 0;
        let targetRotX = 0;
        let screenColor = "#8b5cf6"; // Violet/Purple as primary accent

        if (offset < 0.25) {
            // Hero
            targetRotY = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
            targetRotX = Math.sin(state.clock.elapsedTime * 0.3) * 0.05;
            screenColor = "#8b5cf6"; // Violet
        } else if (offset < 0.5) {
            // About & Skills
            targetRotY = 0.5; // Turn to right
            targetRotX = -0.1;
            screenColor = "#f59e0b"; // Orange/Amber accent
        } else if (offset < 0.75) {
            // Projects
            targetRotY = -0.5; // Turn to left
            targetRotX = 0.2;
            screenColor = "#10b981"; // Emerald/Green accent
        } else {
            // Contact
            targetRotY = Math.PI * 2 + Math.sin(state.clock.elapsedTime * 0.5) * 0.2; // Spin and face forward
            targetRotX = 0;
            screenColor = "#06b6d4"; // Cyan accent
        }

        // Responsivitas ukuran laptop untuk HP vs Desktop
        const isMobile = window.innerWidth < 768;
        const targetScale = isMobile ? 0.6 : 1;
        const targetPosY = isMobile ? 0.8 : 0; // Naikkan sedikit di HP

        // Smoothly interpolate rotations, scale, and position
        groupRef.current.rotation.y = MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 3 * delta);
        groupRef.current.rotation.x = MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 3 * delta);
        groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 3 * delta);
        groupRef.current.position.y = MathUtils.lerp(groupRef.current.position.y, targetPosY, 3 * delta);
        
        // Interpolate Screen Color (Emissive)
        if(screenRef.current) {
            screenRef.current.material.emissive.lerp(new THREE.Color(screenColor), 2 * delta);
        }
    });

    return (
        <Float 
            speed={2} // Animation speed
            rotationIntensity={0.5} // XYZ rotation intensity
            floatIntensity={1} // Up/down float intensity
            floatingRange={[-0.2, 0.2]} // Range of y-axis values the object will float within
        >
            <group ref={groupRef} position={[0, 0, 0]}>
                
                {/* Monitor / Laptop Base */}
                <mesh castShadow receiveShadow position={[0, 0, 0]}>
                    <boxGeometry args={[3.2, 2.2, 0.2]} />
                    <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.8} />
                    <Edges 
                        linewidth={2} 
                        scale={1.01} 
                        threshold={15} 
                        color="#ffffff" 
                        transparent 
                        opacity={0.3} 
                    />
                </mesh>

                {/* Inner Screen Bezel */}
                <mesh position={[0, 0, 0.11]}>
                    <boxGeometry args={[3.0, 2.0, 0.02]} />
                    <meshStandardMaterial color="#020617" roughness={0.9} />
                    <Edges 
                        linewidth={1} 
                        scale={1.01} 
                        threshold={15} 
                        color="#ffffff" 
                        transparent 
                        opacity={0.1} 
                    />
                </mesh>

                {/* The glowing screen display */}
                <mesh ref={screenRef} position={[0, 0, 0.12]}>
                    <planeGeometry args={[2.9, 1.9]} />
                    <meshStandardMaterial 
                        color="#000000" 
                        emissive="#f43f5e" 
                        emissiveIntensity={1.5} 
                        toneMapped={false}
                    />
                </mesh>
                
                {/* Code snippets on screen (Text) */}
                <Text
                    position={[-1.2, 0.6, 0.13]}
                    fontSize={0.12}
                    color="#ffffff"
                    anchorX="left"
                    anchorY="top"
                    maxWidth={2.5}
                >
                    {`const Developer = () => {\n  return (\n    <Creative>\n      <Code />\n      <Design />\n    </Creative>\n  );\n};`}
                </Text>

                {/* Keyboard / Base Stand */}
                <mesh castShadow receiveShadow position={[0, -1.2, 0.8]} rotation={[-Math.PI / 2 + 0.2, 0, 0]}>
                    <boxGeometry args={[3.2, 2, 0.1]} />
                    <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.7} />
                    <Edges 
                        linewidth={2} 
                        scale={1.01} 
                        threshold={15} 
                        color="#ffffff" 
                        transparent 
                        opacity={0.3} 
                    />
                </mesh>

                {/* Keyboard keys placeholder */}
                <mesh position={[0, -1.15, 0.8]} rotation={[-Math.PI / 2 + 0.2, 0, 0]}>
                    <boxGeometry args={[2.8, 1.2, 0.02]} />
                    <meshStandardMaterial color="#1e293b" roughness={0.9} />
                    <Edges 
                        linewidth={1} 
                        scale={1.01} 
                        threshold={15} 
                        color="#ffffff" 
                        transparent 
                        opacity={0.15} 
                    />
                </mesh>

            </group>
        </Float>
    );
}

import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import { useState } from 'react';

// Opsi 4: Hujan Kode (The Matrix Rain)
function BackgroundParticles() {
    const groupRef = useRef();
    const scroll = useScroll();

    // Data partikel diinisialisasi sekali
    const particles = useRef(
        Array.from({ length: 120 }).map(() => ({
            x: (Math.random() - 0.5) * 40,
            // y disebar acak dari atas sampai bawah layar
            y: (Math.random() - 0.5) * 60, 
            z: (Math.random() - 0.5) * 20 - 5, // Dorong sedikit ke belakang
            // Kecepatan jatuh (bervariasi)
            speedY: 1 + Math.random() * 2,
            text: ["{}", "[]", "</>", "=>", "===", "++", "&&", "||", "let", "const", "var", "function", "return", "import", "export", "class", "async", "await", "npm", "git", "<div>", "<span>", "<App />"][Math.floor(Math.random() * 23)],
            // Warna-warna tema (Violet, Cyan, Emerald, White)
            color: ["#8b5cf6", "#06b6d4", "#10b981", "#ffffff", "#6366f1"][Math.floor(Math.random() * 5)],
            size: 0.15 + Math.random() * 0.3,
            opacity: 0.1 + Math.random() * 0.5
        }))
    );

    useFrame((state, delta) => {
        if (!groupRef.current) return;
        
        groupRef.current.children.forEach((mesh, index) => {
            const p = particles.current[index];
            
            // Gerak jatuh ke bawah secara lurus (efek hujan)
            mesh.position.y -= p.speedY * delta;
            
            // Efek parallax saat di-scroll (hujan terasa lebih cepat jatuh saat scroll bawah)
            const parallaxY = -(scroll.offset * 10);
            
            // Jika mencapai dasar (misal -30), kembalikan ke atas (misal +30) agar loop terus menerus
            // Penggunaan modulo mencegah terjadinya "loncatan" aneh
            const currentY = p.y - (state.clock.elapsedTime * p.speedY) + parallaxY;
            mesh.position.y = ((currentY % 60) + 60) % 60 - 30;

            // Tidak ada putaran atau ayunan X agar terlihat rapi dan lurus seperti hujan
        });
    });

    return (
        <group ref={groupRef} position={[0, 0, -5]}>
            {particles.current.map((p, i) => (
                <Text
                    key={i}
                    position={[p.x, p.y, p.z]}
                    fontSize={p.size}
                    color={p.color}
                    fillOpacity={p.opacity}
                    // Orientasi lurus menghadap kamera
                    rotation={[0, 0, 0]}
                >
                    {p.text}
                </Text>
            ))}
        </group>
    );
}

export default function Scene() {
    return (
        <>
            <ambientLight intensity={0.2} />
            <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" castShadow />
            <pointLight position={[-10, -10, -5]} color="#8b5cf6" intensity={3} />
            <pointLight position={[10, -10, -5]} color="#f59e0b" intensity={2} />
            
            <FloatingScreen />
            <BackgroundParticles />
        </>
    );
}
