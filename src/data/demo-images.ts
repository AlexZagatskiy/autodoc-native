// Metro needs literal require paths to bundle the images referenced in demo.json.
export const demoImages: Record<string, number> = {
  'assets/demo/golf-vii.png': require('../../assets/demo/golf-vii.png'),
  'assets/demo/octavia-iii.png': require('../../assets/demo/octavia-iii.png'),
  'assets/demo/golf-oil-filter.png': require('../../assets/demo/golf-oil-filter.png'),
  'assets/demo/golf-glow-plug.png': require('../../assets/demo/golf-glow-plug.png'),
  'assets/demo/octavia-spark-plug.png': require('../../assets/demo/octavia-spark-plug.png'),
  'assets/demo/octavia-brake-disc.png': require('../../assets/demo/octavia-brake-disc.png'),
  'assets/demo/cabin-filter.png': require('../../assets/demo/cabin-filter.png'),
  'assets/demo/category-suspension.png': require('../../assets/demo/category-suspension.png'),
  'assets/demo/category-lighting.png': require('../../assets/demo/category-lighting.png'),
  'assets/demo/category-engine.png': require('../../assets/demo/category-engine.png'),
};
