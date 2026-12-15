// Reconstitution de la version simplifiée du 7-8 octobre 2026.
#include <Adafruit_CircuitPlayground.h>

void setup() {
  CircuitPlayground.begin();
}

void loop() {
  float z = CircuitPlayground.motionZ();
  bool secousse = z > 15.0;
  for (int i = 0; i < 10; i++) {
    if (secousse) {
      CircuitPlayground.setPixelColor(i, 255, 0, 0);
    } else {
      CircuitPlayground.setPixelColor(i, 128, 0, 128);
    }
  }
  if (secousse) {
    CircuitPlayground.playTone(800, 300);
  }
  delay(50);
}
