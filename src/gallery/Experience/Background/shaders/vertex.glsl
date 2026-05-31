// Role: Fullscreen background vertex shader that passes UV coordinates into the fragment shader.
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
