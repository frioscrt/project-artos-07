// Góc phố dành cho trận mẫu Titan đấu Phantom Limb: đại lộ rộng kẹp giữa hai dãy cao ốc, phía bắc để hở cho mặt trăng.
export const DAU = { x: 148, z: 160, rong: 62 };
const H = [[82, 114, 92, 122, 56], [82, 114, 128, 158, 49], [82, 114, 164, 196, 63], [82, 114, 202, 232, 49], [182, 214, 96, 126, 49], [182, 214, 132, 162, 63], [182, 214, 168, 200, 52.5], [182, 214, 206, 236, 59.5]];
const NEON = [[.22, .78, 1], [1, .22, .50], [.22, .78, 1], [.45, .55, 1], [.45, .55, 1], [.22, .78, 1], [1, .52, .18], [.22, .78, 1]];
/** tám toà cao ốc hai bên đại lộ; toà nào cũng đánh sập được */
export const toaDau = () => H.map(([x0, x1, z0, z1, h], i) => ({ k: 'thap', x0, x1, z0, z1, h, hat: 9100 + i * 37, dau: i + 1, kieu: [0, 3, 1, 2, 3, 0, 2, 1][i], neon: NEON[i], sang: .22 }));
/** lô nhà cũ nằm đè lên góc này thì bỏ */
export const gocDau = t => t.x1 > 76 && t.x0 < 222 && t.z1 > 84 && t.z0 < 262;
