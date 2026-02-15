/* Make transforms look crisp */
.heroVisual, .ovenDoor, .baguette, .steamPuff { will-change: transform, opacity; }

/* Oven door needs 3D perspective for rotateX */
.oven { perspective: 900px; }
.ovenDoor { transform-style: preserve-3d; }

