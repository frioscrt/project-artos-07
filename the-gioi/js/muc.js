// Bốn mức chất lượng. Cao cho máy có card rời và quay video; Vừa cho laptop thường; Nhẹ cho điện thoại, máy yếu.
export const MUC = {
  cao: { ten: 'Cao', tex: 1024, trang: 4096, mua: 9000, khu: 4, bong: 2048, buoc: 22, tia: 34, aoMau: 10, loe: 6, nhoe: 6, fxaa: 0, suongTi: .5, tiLe: 1.5, tamMon: 1, tamBong: 62, khung: 60 },
  vua: { ten: 'Vừa', tex: 512, trang: 2048, mua: 4500, khu: 2, bong: 1536, buoc: 13, tia: 22, aoMau: 7, loe: 5, nhoe: 4, fxaa: 0, suongTi: .5, tiLe: 1, tamMon: .85, tamBong: 48, khung: 60 },
  nhe: { ten: 'Nhẹ', tex: 512, trang: 1024, mua: 2200, khu: 0, bong: 1024, buoc: 8, tia: 14, aoMau: 5, loe: 5, nhoe: 1, fxaa: 1, suongTi: .33, tiLe: .85, tamMon: .6, tamBong: 36, khung: 30, it: 1 },
  // Siêu nhẹ: hình dựng nhỏ rồi phóng lên, bỏ bóng đổ, phản chiếu, che khuất; dùng cho laptop văn phòng cũ
  sieu: { ten: 'Siêu nhẹ', tex: 256, trang: 512, mua: 700, khu: 0, bong: 64, buoc: 4, tia: 0, aoMau: 0, loe: 3, nhoe: 1, fxaa: 0, suongTi: .25, tiLe: .55, tamMon: .32, tamBong: 0, khung: 24, it: 1, sieu: 1, den: 4 },
};
