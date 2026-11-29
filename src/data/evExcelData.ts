export interface EvStateRow {
  state: string;
  twoW: number;
  threeW: number;
  fourW: number;
  commercial: number;
  totalEvs: number;
  chargers: number;
  fastChargers: number;
  slowChargers: number;
  solarMw: number;
  windMw: number;
  hydroMw: number;
  bioPowerMw: number;
  totalReMw: number;
  evToChargerRatio: number;
  sales2020: number;
  sales2021: number;
  sales2022: number;
  sales2023: number;
  sales2024: number;
  sales2025: number;
  sales2026: number;
  penetration2026: number;
}

export const EV_KPIS = [
  { label: 'EVs on the Road', value: '10,142,266', sub: 'Registered EVs, all years' },
  { label: 'Public Charging Stations', value: '29,151', sub: 'Fast and slow combined' },
  { label: 'EVs per Charger', value: '348', sub: 'National average' },
  { label: 'EV Penetration (2026)', value: '8.43%', sub: 'Average of state rates (10.74% weighted)' },
];

export const EV_YEARLY_TREND = [
  { year: 2020, sales: 125977, avgPenetration: 0.68, weightedPenetration: 0.64 },
  { year: 2021, sales: 341189, avgPenetration: 1.38, weightedPenetration: 1.72 },
  { year: 2022, sales: 1059469, avgPenetration: 3.51, weightedPenetration: 4.71 },
  { year: 2023, sales: 1582739, avgPenetration: 4.89, weightedPenetration: 6.34 },
  { year: 2024, sales: 2026319, avgPenetration: 5.96, weightedPenetration: 7.44 },
  { year: 2025, sales: 2356950, avgPenetration: 6.39, weightedPenetration: 8.05 },
  { year: 2026, sales: 2679267, avgPenetration: 8.43, weightedPenetration: 10.74 },
];

export const RE_MIX = [
  { source: 'Solar', capacityMw: 148749, sharePct: 60.4 },
  { source: 'Wind', capacityMw: 48223, sharePct: 19.6 },
  { source: 'Hydro', capacityMw: 38445, sharePct: 15.6 },
  { source: 'Bio Power', capacityMw: 10846, sharePct: 4.4 },
];

export const EV_STATE_DATA: EvStateRow[] = [
  { state: 'Andaman & Nicobar Island', twoW: 230, threeW: 30, fourW: 158, commercial: 115, totalEvs: 533, chargers: 45, fastChargers: 15, slowChargers: 30, solarMw: 30, windMw: 0, hydroMw: 5, bioPowerMw: 0, totalReMw: 35, evToChargerRatio: 11.8, sales2020: 36, sales2021: 92, sales2022: 23, sales2023: 26, sales2024: 64, sales2025: 166, sales2026: 129, penetration2026: 1.32 },
  { state: 'Andhra Pradesh', twoW: 235827, threeW: 20749, fourW: 20526, commercial: 3238, totalEvs: 280340, chargers: 911, fastChargers: 280, slowChargers: 631, solarMw: 5430, windMw: 4210, hydroMw: 1790, bioPowerMw: 585, totalReMw: 12015, evToChargerRatio: 307.7, sales2020: 1650, sales2021: 9681, sales2022: 29358, sales2023: 32876, sales2024: 56492, sales2025: 59844, sales2026: 91586, penetration2026: 10.69 },
  { state: 'Arunachal Pradesh', twoW: 111, threeW: 9, fourW: 178, commercial: 17, totalEvs: 315, chargers: 15, fastChargers: 5, slowChargers: 10, solarMw: 12, windMw: 0, hydroMw: 1115, bioPowerMw: 0, totalReMw: 1127, evToChargerRatio: 21.0, sales2020: 4, sales2021: 2, sales2022: 2, sales2023: 18, sales2024: 47, sales2025: 103, sales2026: 143, penetration2026: 0.41 },
  { state: 'Assam', twoW: 17691, threeW: 347199, fourW: 1830, commercial: 820, totalEvs: 367540, chargers: 350, fastChargers: 110, slowChargers: 240, solarMw: 235, windMw: 0, hydroMw: 350, bioPowerMw: 12, totalReMw: 597, evToChargerRatio: 1050.1, sales2020: 8357, sales2021: 15633, sales2022: 40697, sales2023: 60786, sales2024: 68131, sales2025: 85142, sales2026: 89767, penetration2026: 17.58 },
  { state: 'Bihar', twoW: 109895, threeW: 428937, fourW: 4674, commercial: 714, totalEvs: 544220, chargers: 420, fastChargers: 130, slowChargers: 290, solarMw: 320, windMw: 0, hydroMw: 110, bioPowerMw: 128, totalReMw: 558, evToChargerRatio: 1295.8, sales2020: 12446, sales2021: 23083, sales2022: 55755, sales2023: 88223, sales2024: 112856, sales2025: 123797, sales2026: 129597, penetration2026: 10.72 },
  { state: 'Chandigarh', twoW: 7709, threeW: 11664, fourW: 7042, commercial: 421, totalEvs: 26836, chargers: 140, fastChargers: 45, slowChargers: 95, solarMw: 65, windMw: 0, hydroMw: 0, bioPowerMw: 0, totalReMw: 65, evToChargerRatio: 191.7, sales2020: 369, sales2021: 729, sales2022: 2720, sales2023: 6388, sales2024: 6182, sales2025: 5182, sales2026: 5286, penetration2026: 12.23 },
  { state: 'Chhattisgarh', twoW: 143197, threeW: 59734, fourW: 10083, commercial: 703, totalEvs: 213717, chargers: 310, fastChargers: 95, slowChargers: 215, solarMw: 1180, windMw: 0, hydroMw: 120, bioPowerMw: 285, totalReMw: 1585, evToChargerRatio: 689.4, sales2020: 1489, sales2021: 4216, sales2022: 22361, sales2023: 38245, sales2024: 48860, sales2025: 47736, sales2026: 51485, penetration2026: 9.56 },
  { state: 'Delhi', twoW: 200450, threeW: 187353, fourW: 48534, commercial: 24089, totalEvs: 460426, chargers: 1952, fastChargers: 620, slowChargers: 1332, solarMw: 295, windMw: 0, hydroMw: 0, bioPowerMw: 55, totalReMw: 350, evToChargerRatio: 235.9, sales2020: 12374, sales2021: 25792, sales2022: 62225, sales2023: 73717, sales2024: 80388, sales2025: 113758, sales2026: 93454, penetration2026: 13.53 },
  { state: 'Goa', twoW: 40359, threeW: 218, fourW: 6549, commercial: 409, totalEvs: 47535, chargers: 170, fastChargers: 55, slowChargers: 115, solarMw: 35, windMw: 0, hydroMw: 0, bioPowerMw: 0, totalReMw: 35, evToChargerRatio: 279.6, sales2020: 82, sales2021: 1100, sales2022: 5687, sales2023: 9485, sales2024: 11491, sales2025: 9369, sales2026: 10475, penetration2026: 14.63 },
  { state: 'Gujarat', twoW: 351236, threeW: 18650, fourW: 47268, commercial: 3229, totalEvs: 420383, chargers: 1484, fastChargers: 470, slowChargers: 1014, solarMw: 32302, windMw: 12180, hydroMw: 790, bioPowerMw: 115, totalReMw: 45387, evToChargerRatio: 283.3, sales2020: 1124, sales2021: 9761, sales2022: 68994, sales2023: 88618, sales2024: 75759, sales2025: 75780, sales2026: 101514, penetration2026: 5.67 },
  { state: 'Haryana', twoW: 69484, threeW: 94004, fourW: 12299, commercial: 5949, totalEvs: 181736, chargers: 737, fastChargers: 220, slowChargers: 517, solarMw: 1450, windMw: 0, hydroMw: 70, bioPowerMw: 285, totalReMw: 1805, evToChargerRatio: 246.6, sales2020: 2980, sales2021: 8665, sales2022: 25840, sales2023: 30605, sales2024: 43008, sales2025: 37404, sales2026: 33675, penetration2026: 3.77 },
  { state: 'Himachal Pradesh', twoW: 5507, threeW: 634, fourW: 1898, commercial: 603, totalEvs: 8642, chargers: 196, fastChargers: 65, slowChargers: 131, solarMw: 165, windMw: 0, hydroMw: 4210, bioPowerMw: 12, totalReMw: 4387, evToChargerRatio: 44.1, sales2020: 181, sales2021: 326, sales2022: 1016, sales2023: 1144, sales2024: 1767, sales2025: 1939, sales2026: 2297, penetration2026: 1.77 },
  { state: 'Jammu and Kashmir', twoW: 14202, threeW: 38601, fourW: 1701, commercial: 363, totalEvs: 54867, chargers: 160, fastChargers: 50, slowChargers: 110, solarMw: 55, windMw: 0, hydroMw: 3360, bioPowerMw: 0, totalReMw: 3415, evToChargerRatio: 342.9, sales2020: 74, sales2021: 1147, sales2022: 4690, sales2023: 9752, sales2024: 13212, sales2025: 11827, sales2026: 14301, penetration2026: 7.63 },
  { state: 'Jharkhand', twoW: 51897, threeW: 81795, fourW: 2721, commercial: 795, totalEvs: 137208, chargers: 270, fastChargers: 85, slowChargers: 185, solarMw: 125, windMw: 0, hydroMw: 210, bioPowerMw: 4, totalReMw: 339, evToChargerRatio: 508.2, sales2020: 1516, sales2021: 3740, sales2022: 13681, sales2023: 21124, sales2024: 25978, sales2025: 34028, sales2026: 37556, penetration2026: 6.92 },
  { state: 'Karnataka', twoW: 792445, threeW: 39848, fourW: 68304, commercial: 14161, totalEvs: 914758, chargers: 6096, fastChargers: 1845, slowChargers: 4251, solarMw: 11346, windMw: 6580, hydroMw: 3820, bioPowerMw: 1910, totalReMw: 23656, evToChargerRatio: 150.1, sales2020: 9682, sales2021: 33275, sales2022: 95770, sales2023: 152710, sales2024: 179217, sales2025: 203695, sales2026: 242834, penetration2026: 13.85 },
  { state: 'Kerala', twoW: 339742, threeW: 29339, fourW: 68293, commercial: 2276, totalEvs: 439650, chargers: 1552, fastChargers: 480, slowChargers: 1072, solarMw: 1220, windMw: 68, hydroMw: 1890, bioPowerMw: 20, totalReMw: 3198, evToChargerRatio: 283.3, sales2020: 1376, sales2021: 8737, sales2022: 39645, sales2023: 75824, sales2024: 83275, sales2025: 106979, sales2026: 124908, penetration2026: 14.10 },
  { state: 'Ladakh', twoW: 63, threeW: 1, fourW: 23, commercial: 20, totalEvs: 107, chargers: 15, fastChargers: 5, slowChargers: 10, solarMw: 50, windMw: 0, hydroMw: 113, bioPowerMw: 0, totalReMw: 163, evToChargerRatio: 7.1, sales2020: 0, sales2021: 6, sales2022: 40, sales2023: 28, sales2024: 18, sales2025: 3, sales2026: 12, penetration2026: 0.27 },
  { state: 'Lakshadweep', twoW: 97, threeW: 11, fourW: 7, commercial: 32, totalEvs: 147, chargers: 5, fastChargers: 2, slowChargers: 3, solarMw: 5, windMw: 0, hydroMw: 0, bioPowerMw: 0, totalReMw: 5, evToChargerRatio: 29.4, sales2020: 7, sales2021: 5, sales2022: 2, sales2023: 9, sales2024: 15, sales2025: 32, sales2026: 79, penetration2026: 8.82 },
  { state: 'Madhya Pradesh', twoW: 345014, threeW: 144968, fourW: 16321, commercial: 5802, totalEvs: 512105, chargers: 852, fastChargers: 270, slowChargers: 582, solarMw: 5680, windMw: 2890, hydroMw: 2230, bioPowerMw: 138, totalReMw: 10938, evToChargerRatio: 601.1, sales2020: 3362, sales2021: 10446, sales2022: 36818, sales2023: 67978, sales2024: 100478, sales2025: 139921, sales2026: 155205, penetration2026: 11.75 },
  { state: 'Maharashtra', twoW: 980578, threeW: 62968, fourW: 108120, commercial: 21224, totalEvs: 1172890, chargers: 4166, fastChargers: 1260, slowChargers: 2906, solarMw: 20276, windMw: 5490, hydroMw: 3350, bioPowerMw: 2640, totalReMw: 31756, evToChargerRatio: 281.5, sales2020: 7123, sales2021: 29903, sales2022: 135964, sales2023: 194152, sales2024: 241819, sales2025: 266572, sales2026: 300252, penetration2026: 10.98 },
  { state: 'Manipur', twoW: 1120, threeW: 2457, fourW: 334, commercial: 4, totalEvs: 3915, chargers: 12, fastChargers: 4, slowChargers: 8, solarMw: 15, windMw: 0, hydroMw: 105, bioPowerMw: 0, totalReMw: 120, evToChargerRatio: 326.3, sales2020: 102, sales2021: 114, sales2022: 341, sales2023: 399, sales2024: 422, sales2025: 1199, sales2026: 1344, penetration2026: 4.70 },
  { state: 'Meghalaya', twoW: 626, threeW: 1549, fourW: 256, commercial: 247, totalEvs: 2678, chargers: 24, fastChargers: 8, slowChargers: 16, solarMw: 10, windMw: 0, hydroMw: 322, bioPowerMw: 0, totalReMw: 332, evToChargerRatio: 111.6, sales2020: 3, sales2021: 5, sales2022: 41, sales2023: 115, sales2024: 798, sales2025: 945, sales2026: 778, penetration2026: 2.08 },
  { state: 'Mizoram', twoW: 2698, threeW: 1, fourW: 24, commercial: 0, totalEvs: 2723, chargers: 6, fastChargers: 2, slowChargers: 4, solarMw: 30, windMw: 0, hydroMw: 66, bioPowerMw: 0, totalReMw: 96, evToChargerRatio: 453.8, sales2020: 1, sales2021: 1, sales2022: 36, sales2023: 168, sales2024: 560, sales2025: 825, sales2026: 1138, penetration2026: 3.99 },
  { state: 'Nagaland', twoW: 49, threeW: 2, fourW: 30, commercial: 3, totalEvs: 84, chargers: 6, fastChargers: 2, slowChargers: 4, solarMw: 5, windMw: 0, hydroMw: 75, bioPowerMw: 0, totalReMw: 80, evToChargerRatio: 14.0, sales2020: 12, sales2021: 2, sales2022: 3, sales2023: 6, sales2024: 13, sales2025: 23, sales2026: 27, penetration2026: 0.11 },
  { state: 'Odisha', twoW: 299920, threeW: 28116, fourW: 15913, commercial: 2881, totalEvs: 346830, chargers: 521, fastChargers: 160, slowChargers: 361, solarMw: 850, windMw: 0, hydroMw: 2150, bioPowerMw: 62, totalReMw: 3062, evToChargerRatio: 665.7, sales2020: 903, sales2021: 5626, sales2022: 28443, sales2023: 44542, sales2024: 65308, sales2025: 79235, sales2026: 124206, penetration2026: 15.73 },
  { state: 'Puducherry', twoW: 17798, threeW: 1419, fourW: 603, commercial: 128, totalEvs: 19948, chargers: 80, fastChargers: 25, slowChargers: 55, solarMw: 15, windMw: 0, hydroMw: 0, bioPowerMw: 0, totalReMw: 15, evToChargerRatio: 249.4, sales2020: 89, sales2021: 406, sales2022: 1483, sales2023: 2637, sales2024: 4514, sales2025: 4608, sales2026: 6280, penetration2026: 8.77 },
  { state: 'Punjab', twoW: 95240, threeW: 75043, fourW: 12172, commercial: 699, totalEvs: 183154, chargers: 582, fastChargers: 170, slowChargers: 412, solarMw: 1510, windMw: 0, hydroMw: 1110, bioPowerMw: 560, totalReMw: 3180, evToChargerRatio: 314.7, sales2020: 832, sales2021: 4650, sales2022: 14056, sales2023: 25754, sales2024: 44468, sales2025: 45272, sales2026: 48449, penetration2026: 7.06 },
  { state: 'Rajasthan', twoW: 376653, threeW: 137039, fourW: 42580, commercial: 4818, totalEvs: 561090, chargers: 1174, fastChargers: 370, slowChargers: 804, solarMw: 42166, windMw: 5420, hydroMw: 24, bioPowerMw: 125, totalReMw: 47735, evToChargerRatio: 477.9, sales2020: 5613, sales2021: 23478, sales2022: 78291, sales2023: 93818, sales2024: 109375, sales2025: 114452, sales2026: 138353, penetration2026: 10.26 },
  { state: 'Sikkim', twoW: 12, threeW: 0, fourW: 18, commercial: 0, totalEvs: 30, chargers: 15, fastChargers: 5, slowChargers: 10, solarMw: 10, windMw: 0, hydroMw: 2282, bioPowerMw: 0, totalReMw: 2292, evToChargerRatio: 2.0, sales2020: 0, sales2021: 0, sales2022: 0, sales2023: 0, sales2024: 7, sales2025: 9, sales2026: 14, penetration2026: 0.13 },
  { state: 'Tamil Nadu', twoW: 611568, threeW: 42424, fourW: 53127, commercial: 9078, totalEvs: 716197, chargers: 1894, fastChargers: 580, slowChargers: 1314, solarMw: 13909, windMw: 11250, hydroMw: 2180, bioPowerMw: 1025, totalReMw: 28364, evToChargerRatio: 378.1, sales2020: 5697, sales2021: 30047, sales2022: 67024, sales2023: 90249, sales2024: 131453, sales2025: 166231, sales2026: 227707, penetration2026: 10.57 },
  { state: 'Telangana', twoW: 282148, threeW: 19332, fourW: 61501, commercial: 2416, totalEvs: 365397, chargers: 1014, fastChargers: 320, slowChargers: 694, solarMw: 5020, windMw: 135, hydroMw: 2410, bioPowerMw: 225, totalReMw: 7790, evToChargerRatio: 360.4, sales2020: 1323, sales2021: 9646, sales2022: 34558, sales2023: 50347, sales2024: 75635, sales2025: 83772, sales2026: 110890, penetration2026: 12.62 },
  { state: 'Tripura', twoW: 1900, threeW: 41919, fourW: 146, commercial: 178, totalEvs: 44143, chargers: 11, fastChargers: 4, slowChargers: 7, solarMw: 18, windMw: 0, hydroMw: 68, bioPowerMw: 0, totalReMw: 86, evToChargerRatio: 4013.0, sales2020: 3419, sales2021: 2432, sales2022: 4177, sales2023: 6311, sales2024: 9614, sales2025: 10229, sales2026: 8088, penetration2026: 17.98 },
  { state: 'UT of DNH and DD', twoW: 833, threeW: 106, fourW: 292, commercial: 50, totalEvs: 1281, chargers: 30, fastChargers: 10, slowChargers: 20, solarMw: 45, windMw: 0, hydroMw: 0, bioPowerMw: 0, totalReMw: 45, evToChargerRatio: 42.7, sales2020: 24, sales2021: 28, sales2022: 142, sales2023: 160, sales2024: 338, sales2025: 301, sales2026: 291, penetration2026: 1.37 },
  { state: 'Uttar Pradesh', twoW: 416851, threeW: 1219224, fourW: 42516, commercial: 4965, totalEvs: 1683556, chargers: 2316, fastChargers: 735, slowChargers: 1581, solarMw: 4150, windMw: 0, hydroMw: 530, bioPowerMw: 2190, totalReMw: 6870, evToChargerRatio: 726.9, sales2020: 31256, sales2021: 66689, sales2022: 162879, sales2023: 278294, sales2024: 369298, sales2025: 405378, sales2026: 373483, penetration2026: 11.53 },
  { state: 'Uttarakhand', twoW: 39162, threeW: 56798, fourW: 4517, commercial: 307, totalEvs: 100784, chargers: 236, fastChargers: 75, slowChargers: 161, solarMw: 410, windMw: 0, hydroMw: 2180, bioPowerMw: 145, totalReMw: 2735, evToChargerRatio: 427.1, sales2020: 2392, sales2021: 5320, sales2022: 15560, sales2023: 16801, sales2024: 19834, sales2025: 20244, sales2026: 20850, penetration2026: 8.67 },
  { state: 'West Bengal', twoW: 103280, threeW: 201650, fourW: 16511, commercial: 5060, totalEvs: 326501, chargers: 1384, fastChargers: 228, slowChargers: 1156, solarMw: 310, windMw: 0, hydroMw: 1410, bioPowerMw: 325, totalReMw: 2045, evToChargerRatio: 235.9, sales2020: 10079, sales2021: 6406, sales2022: 11147, sales2023: 21430, sales2024: 45625, sales2025: 100950, sales2026: 132814, penetration2026: 11.79 },
];
