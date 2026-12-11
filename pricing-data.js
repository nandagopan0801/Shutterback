/* ==========================================================================
   SHUTTERBACK CENTRAL PRICING DATASET (INR)
   ==========================================================================
   Last Checked Date: 2026-12-11
   How to update prices:
   1. Locate the camera entry by its `id` key (e.g. 'sony-a7-iii').
   2. Update `shutterbackPriceINR` (use a number in INR, or `null` if awaiting verification).
   3. Update `newRetailPriceINR`, `usedMarketRangeINR`, `usedMarketRangeLabel`,
      `verificationStatus`, `lastVerifiedDate`, and `sources` to match new checks.
   ========================================================================== */

window.SHUTTERBACK_PRICING = {
  'canon-ae-1': {
    id: 'canon-ae-1',
    cameraName: 'Canon AE-1',
    exactModel: 'Canon AE-1 (1976, 35mm Film SLR)',
    variantNote: 'Body-only vs Canon FD 50mm f/1.8 kit and AE-1 vs AE-1 Program variant to be confirmed per unit.',
    grade: 'A-',
    newRetailPriceINR: null,
    newRetailNote: 'Discontinued',
    usedMarketRangeINR: [10500, 22000],
    usedMarketRangeLabel: '₹10,500 – ₹22,000 (Indian classifieds & vintage dealers; serviced units up to ₹32,000)',
    shutterbackPriceINR: 14990,
    verificationStatus: 'needs_variant_confirmation',
    statusLabel: 'Market Estimate · Confirm Lens Inclusion',
    lastVerifiedDate: '2026-12-11',
    sources: [
      { name: 'Film Cam India', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGUPIu7b12-DBC5Vc7EDgpOU3DllpLjoNbsoVCgr8JeP7_CqISjSOyvZlQ5xuGxH4nPodap6VGcS9FDAubkk99snEcZslUR1RJn9e_dlwlm9fqrvwQvT8a_bL4G6hrkbaW3wFn-yUeDE8B3EDhNjzRP8CfPKTbxeujLrq5l4rKHw-jTkWXNqJwCnuNYJqQ1pf2uFv_CTWHDtxpPpWfw', note: 'AE-1 / AE-1 Program listings around ₹10,500 with FD 50mm' },
      { name: 'Etsy Vintage Reference', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFSskIStWOel37J2kZwWR0C4u1NbrvMe0DOeGEvTH8XShyXyZtZde0C2_qFJKDjBLZIKrLUoGfgOtg4rz_BN1ik8_JcAkxbX78_RpmRtAgWJE37vqEc1BTRYo0X9yGGAHiW', note: 'Serviced Canon AE-1 with FD 50mm lens benchmark' }
    ]
  },
  'nikon-fm2': {
    id: 'nikon-fm2',
    cameraName: 'Nikon FM2',
    exactModel: 'Nikon FM2 (1982, 35mm Mechanical Film SLR)',
    variantNote: 'Confirm FM2 vs FM2n variant and whether listed body-only or with Nikkor 50mm lens.',
    grade: 'A',
    newRetailPriceINR: null,
    newRetailNote: 'Discontinued',
    usedMarketRangeINR: [18000, 40000],
    usedMarketRangeLabel: '₹18,000 – ₹40,000 (Indian classifieds & vintage dealers; serviced kits higher)',
    shutterbackPriceINR: 28500,
    verificationStatus: 'needs_variant_confirmation',
    statusLabel: 'Market Estimate · Confirm Variant & Lens',
    lastVerifiedDate: '2026-12-11',
    sources: [
      { name: 'OLX India', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQH0-vSWca_wN007_iV4kWjx7WWrQBv1r09LSjuj339Bl8pV-aHmD7kqyPwSFMrzHGMmKJXVq014eppEDDBhfuhauu4uR0F5LCiKI1yQAJyPZ1T2Wg2G02x34AYMpgoFTpvy5Jx7372NK-RPgcWMXahJfoJor2w7FZzE_fTJ18F3wrRwDbK-DSBt51x5l3gDlnezGaIxTemchlWM-DKg-PatBvFeYA6JWOPwQuomxjU=', note: 'Used Nikon FM2 listings up to ₹40,000' },
      { name: 'Film Cam India', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGGTHHeC2ebJRfWS3XeUnWVhIZbqNy7-4QhzPfSxg_R1ZyZJqT0WDfXsuBvJDpW8xgGz5THSRAT43SQaKkZbbZvaPOrwPA-4BVUXqOxO9EL1NPtq-2dhgnrWwPkhV6a2f0qMj4puW6znzjJC97qezABcAqzum79w1ctXn8=', note: 'Nikon FM2/FM2n Indian vintage listings' },
      { name: 'Vintage Cameras India', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFdZucnKYcly65Npjx9bLhNXTbFiLdaCVqmAECfNxdUQLc8DZXcMriEmOzB222emg6lpbWcxw5SrQXwVkkKR0HXoKC7XxF7v1j-v49xTtAsO9WFlgwh70N9aUUnHk-moEdGuNDAQBAAfVqz8lbVijk=', note: 'Historical Nikon FM2 archive reference' }
    ]
  },
  'sony-a7-iii': {
    id: 'sony-a7-iii',
    cameraName: 'Sony A7 III',
    exactModel: 'Sony Alpha ILCE-7M3 / A7 III (2018, Full-Frame Mirrorless, Body Only)',
    variantNote: 'Body Only pricing (distinct from 28-70mm ILCE-7M3K kit).',
    grade: 'A',
    newRetailPriceINR: 146990,
    newRetailNote: '₹1,46,990 (Flipkart Body Only)',
    usedMarketRangeINR: [63999, 98000],
    usedMarketRangeLabel: '₹63,999 – ₹98,000 (Indian pre-owned camera stores & classifieds, Body Only)',
    shutterbackPriceINR: 79990,
    verificationStatus: 'verified',
    statusLabel: 'Verified Indian Market Price',
    lastVerifiedDate: '2026-12-11',
    sources: [
      { name: 'Flipkart (New Body Only)', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQE7kqfA04WM3JXyk4i6ECv3hld-T5mBNrHmYZqlg6dZN-ZrwVenEnb4nxj7Zu0pkaQOoibNgCP9DlrNOF2H0eTfcbuLkNfV4WAKlf527nVLFs7B6Su5jSrD-0uioLutamhLGnmKJv6CG6PPtTWTL0ohuBvmPmROBrFK1QJFntYKwTWa5rLSkKOZh_VxRX945i9ag9gRCQHvChR4UwmpSvu36c29qcSn0I2XedwSAHE=', note: 'New ILCE-7M3 Body Only listed at ₹1,46,990' },
      { name: 'Megapixel Camera Store', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEPVvsdgC9gx6slSM-s3nftDYHguskCWwgwYIy_LHA8ct0bb8zIORgm6aw1G3_wz5RvzygWlaaaPL6ANo1NxvwY2O4CoC1CK4JM0DnLqeWz1rXHMtOqbMl0Tpg560bqDloD77cIvgttlNSaqMQ05r4=', note: 'Used A7 III Body Only from ₹63,999 to ₹69,999' },
      { name: 'CamNext', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQE3LXu30OPl9LWOJdfA5bx-2VPUYv7D6fkifNel3HPc5iu_W81g7lycG3_BHWr0kZru1wT1c0Xh7sXtio9JQo11fnCMsVykU_ukFjRnqC_f_yHxIiprjf-oapuKwXSqUKo3jFoOzyjkgwoCvY4EGHGBNCDNHOfDY1jtVPxV2ZUKL3I=', note: 'Used A7 III Body Only listed around ₹79,890' },
      { name: 'OLX India', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQERAoFsUK4o7qdor3WdO_5WntzX7ERLqSifmg7rbW64bJCKCRNcbcVEB3yYxcr9JaHlhJ1EnfygvrrvGKUyfiNg5J0UEotvr0rYrIGJo_hyTnXpcLZnHrn6gbjk29azRtIJj6qZbw==', note: 'Peer-to-peer used listings ₹65,000–₹85,000' }
    ]
  },
  'leica-m6': {
    id: 'leica-m6',
    cameraName: 'Leica M6',
    exactModel: 'Leica M6 (1984, 35mm Rangefinder, Body Only)',
    variantNote: '1984 Classic vs TTL and domestic Indian pre-owned stock require manual dealer verification (2022 reissue is ₹7,20,000 MRP).',
    grade: 'A-',
    newRetailPriceINR: null,
    newRetailNote: '1984 original discontinued (2022 reissue MRP: ₹7,20,000 at Leica Store India)',
    usedMarketRangeINR: [220000, 380000],
    usedMarketRangeLabel: '₹2,20,000 – ₹3,80,000 (Estimated reference range; scarce domestic Indian listings)',
    shutterbackPriceINR: null,
    verificationStatus: 'requires_verification',
    statusLabel: 'Requires Manual Price Verification',
    lastVerifiedDate: '2026-12-11',
    sources: [
      { name: 'Leica Store India', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEC_vWZomewF-Th-BS6DqQHx97aFlUCEn6fmpX9N0kOd8TcH6ojAUJHSizpdP711jwAcL6iL_s8xWM7ukUE90nl60dg7iqLrcS8OJYQRfXH4P1OVmJ-Eudm-NfFnJSucfzGV3Y=', note: 'Contemporary Leica M6 (Black) reissue MRP ₹7,20,000' },
      { name: 'Leica Store India Pre-Owned', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEIPbvModtvILGqH_RSp-Pb0ANtFToGhvb5naDwhKoSEEf5ZMXgymgI1jNO4iMtvLayLq8US06uNMAHH-Cgb7y0zvBN_Z73hoxMenap2F7JCOPVpRgcTxpQgZtL1w==', note: 'Pre-owned availability varies by enquiry' },
      { name: 'OLX India', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFLEXcGAcxJNDBvmB9ah2W0NcGnfyDnp0Z_IXv-8fjwchWDvmqyInbN3RflClXjvB2ZoUPCi3Z_x5RCQaeCyWaQicQi8YETEPLlaeWrRyuLeQhwnW7-3A_ZFYohvpGPPi-iM3PV', note: 'Scarce unverified classified listings' }
    ]
  },
  'olympus-om-1': {
    id: 'olympus-om-1',
    cameraName: 'Olympus OM-1',
    exactModel: 'Olympus OM-1 (1972, 35mm Film SLR)',
    variantNote: '1972 35mm film body (distinct from digital OM System OM-1). Confirm Zuiko 50mm lens inclusion.',
    grade: 'B+',
    newRetailPriceINR: null,
    newRetailNote: 'Discontinued',
    usedMarketRangeINR: [15000, 35000],
    usedMarketRangeLabel: '₹15,000 – ₹35,000 (Indian classifieds & curated film stores; OLX kits from ₹8,000)',
    shutterbackPriceINR: 16500,
    verificationStatus: 'needs_variant_confirmation',
    statusLabel: 'Market Estimate · Confirm Lens Inclusion',
    lastVerifiedDate: '2026-12-11',
    sources: [
      { name: 'OLX India', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEd8q2FrEZ9eyAH2HrVCKYWdFBGCV-YWrS2z_6islkSI6xMUZnPAQujpjrPtx47szLK56--Mbb0AyNPaQdIlfk3KEFFf8OVWpzvaYAWJVl6yOVuw4ju7UYmoqOfBwJ1yOR-AjwsdcjTGOsKfjM_fnUpAknTBW45sKdV_vilQk0=', note: 'Used Olympus OM-1 listings from ₹8,000–₹25,000' },
      { name: 'JJMehta (Digital Distinction)', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQECZz1aoeTUEPMjJs1EXDFX29I5Dfr9A7JtBp-AkqeOHZ9PQr15hGsQsQgxYpxdJWCjoCyGggFQrA_N_ue9C1s9V8b299dWaW8a5w8z5ncWVSAqw9y_fAWL5jJrAMlgATHlob_T6-LnRZq1KLQ=', note: 'Confirms digital OM System OM-1 is a separate >₹1,00,000 model' }
    ]
  },
  'pentax-k1000': {
    id: 'pentax-k1000',
    cameraName: 'Pentax K1000',
    exactModel: 'Pentax K1000 (1976, 35mm Mechanical Film SLR)',
    variantNote: 'Confirm whether priced body-only or with SMC Pentax-M 50mm f/2 / f/1.7 lens.',
    grade: 'B+',
    newRetailPriceINR: null,
    newRetailNote: 'Discontinued',
    usedMarketRangeINR: [12000, 24000],
    usedMarketRangeLabel: '₹12,000 – ₹24,000 (Indian classifieds & vintage film stores)',
    shutterbackPriceINR: 15500,
    verificationStatus: 'needs_variant_confirmation',
    statusLabel: 'Market Estimate · Confirm Lens Inclusion',
    lastVerifiedDate: '2026-12-11',
    sources: [
      { name: 'OLX India', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGF0ov9uVTI5eOUcoUMQ4vxgcI9-BfgT7b9Olc7sLycC-91T-HRBcL8XTo0qe9ruP-9y7Eom9qzWFmiQOlxEA0GXQ5Fjehz5v-9LH1rF74jLCsabhgYiILk0xecjYy1Um13o1MprVevJp_TX1A=', note: 'Pentax K1000 listings across Indian cities ₹15,000–₹20,000' },
      { name: 'Film Cam India', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEl9ZkC9oPFBD67_ANv_gB8j0zrl7v2AKS_lvtbhMza061ZN8fw3y7af3xQPdZQkuGvhhFq42rHfEpCNQpjWHeoGo3jhZAGIEhTWg_yGBQHVijgPHrsLRFmxXiXVwyuWr9Xl8B7im2aPqML86CQHWKRwO7BfDPfyOI8xzJkt4mJC7Q5DSdpnqJULOvM_A==', note: 'Indian vintage SLR marketplace reference' }
    ]
  },
  'fujifilm-x100v': {
    id: 'fujifilm-x100v',
    cameraName: 'Fujifilm X100V',
    exactModel: 'Fujifilm X100V (2020, APS-C Digital Compact, Fixed 23mm f/2 Lens)',
    variantNote: 'Fixed-lens camera; no separate body-only vs kit distinction.',
    grade: 'A',
    newRetailPriceINR: null,
    newRetailNote: 'Discontinued (succeeded by X100VI; historical CamNext MRP ₹1,56,895 out of stock)',
    usedMarketRangeINR: [70000, 110000],
    usedMarketRangeLabel: '₹70,000 – ₹1,10,000 (Fair ₹70k–₹85k; Mint/Like-New ₹90k–₹1.10L in India)',
    shutterbackPriceINR: 94990,
    verificationStatus: 'verified',
    statusLabel: 'Verified Indian Market Price',
    lastVerifiedDate: '2026-12-11',
    sources: [
      { name: 'Cashify', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQG1hVyhHi38BVACOWGJW351AWZL6y__4VglZWpfgo5nNH3p5ZkLRwWS0P8fT3UT0u8PdZfiUu6wOzlbm1fo3uWJ6cJPaE0GbEJe9iXyjYwOU38njVI7jEksuLqkELza0HI_1Dw=', note: 'Fujifilm X100V market reference around ₹1,04,000' },
      { name: 'CamNext', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFbjzXo6dejnpP64bCiBa5BZETkNbaCdfb4CRrpsbg3PYYgBLRdDEjhhrEspeLghkElZ2lld9otcu08-LSoV8MO5Q8FTCHuD_t1vxZ907wOOAwI2poIFR6yyfvgyKvapltOjy97nJby2vqL0V40p42nIYZsToF9oYIjb89TDDHWZPhc2WteUVnND7jjSU71nDRNPhjYALrylAV18x7ErRJ9mHa5BlyzLJcQNwm7d4UxpO6XajEPKW1_MKVU2YZc0H93yCKfJDo3ULgsYda9XBWfaYioHRDmle0fsVlWowEi8Q==', note: 'Historical MRP ₹1,56,895 (out of stock)' },
      { name: 'JJMehta Forum', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHsH2RQZzxSWVscIHwSMFRCdEVuet-fbYBwaXUdzNAfn4djcv1r19HB3uoJGGBk0_hjPMg21mCHJc22R7an0SSfOYcS52TL_UVHq_71q-Vmf43kpL1jSEPYVPkjnZx9dcQOa3ujjV71cQpu-J8=', note: 'Active pre-owned community listings in India' }
    ]
  },
  'minolta-x-700': {
    id: 'minolta-x-700',
    cameraName: 'Minolta X-700',
    exactModel: 'Minolta X-700 (1981, 35mm Film SLR)',
    variantNote: 'Confirm MD 50mm lens inclusion and capacitor operational health per unit.',
    grade: 'B',
    newRetailPriceINR: null,
    newRetailNote: 'Discontinued',
    usedMarketRangeINR: [12000, 28000],
    usedMarketRangeLabel: '₹12,000 – ₹28,000 (Tested working in India; untested ₹8,000–₹12,000)',
    shutterbackPriceINR: 14500,
    verificationStatus: 'needs_variant_confirmation',
    statusLabel: 'Market Estimate · Confirm Lens & Capacitor',
    lastVerifiedDate: '2026-12-11',
    sources: [
      { name: 'OLX India', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEhlJ_5kLvgRK_mdEES5_mqZO7jwH0ZMhGVT_WUIh4O3WtboEtA6qfr13F7TiQ_1dymKQokd4IbRq1gvde8tZY8D1HN_WgL2kph2FG0wOwb0-Shbf1JLWcRzHsYPQ8xnvqnnUk6iwk=', note: 'Minolta X-700 listings around ₹15,000–₹22,000' },
      { name: 'Etsy Vintage Reference', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGtKuR_il8z0Z8n1bbQ3z_8ltBFNZgmKyIeeLMZglkYoAFK0ZtwPS8CC_a_zCHbxR6jGymG1dZCJb6t4UL85dfrCFhfnbv_VfaA1MebaTzuG5C4-EzRRWAyiEHOzWHLLGSLpfDCdA==', note: 'Serviced Minolta X-700 reference ₹22,000–₹38,000' }
    ]
  },
  'canon-eos-5d-mark-iv': {
    id: 'canon-eos-5d-mark-iv',
    cameraName: 'Canon EOS 5D Mark IV',
    exactModel: 'Canon EOS 5D Mark IV (2016, Full-Frame DSLR, Body Only)',
    variantNote: 'Body Only pricing (excludes EF 24-105mm kit lens).',
    grade: 'B+',
    newRetailPriceINR: null,
    newRetailNote: 'Discontinued (legacy e-commerce new listings unreliable)',
    usedMarketRangeINR: [45000, 70000],
    usedMarketRangeLabel: '₹45,000 – ₹70,000 (WorthyTen from ₹46,050; Cashify ₹63,499; Megapixel/CamNext up to ₹70,000)',
    shutterbackPriceINR: 56990,
    verificationStatus: 'verified',
    statusLabel: 'Verified Indian Market Price',
    lastVerifiedDate: '2026-12-11',
    sources: [
      { name: 'WorthyTen', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGhVnX9KbUk0zZzmUWtxIdibeUy43IBKlrthBju-3kSZVMf4lMlZozDlDI1lfCpdD60TpH2pR_5aIz__yt5lezTKiJg-6tpROzvH9Qr6V5UmuqKhpKtX4wXxgHRbaFs7x-u_VNp4nFbajSuUa8=', note: 'Graded pre-owned 5D Mark IV starting from ₹46,050' },
      { name: 'Cashify', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEX3wqm0Vk3G113hp6WFE_Wx4jpjjeIFG6ReponD2bSXkw4SqRjSvCxPRYbozmzKAG1RK_vVaZ2RBw7bxn93FDSoxoBLAL9KbcuTTxj472aTn7CLCWW7-pEDrTImUD_wS3sacNbBU542YGeHcA14mADfzCGKD9s2rB4aubNmwu1X47qExVE', note: 'Certified refurbished body typically around ₹63,499' },
      { name: 'Megapixel Camera Store', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHZqmszUps4cXIY5nDP5Hz1r3MFnBc9c0VcSWpY6Kh-bsuSCyrXiFm5M9l8wNK7K0iXRjHJbn5oaXRb2svdmlRWucC49ZLPz_BItvWUeJHj-7TigaNGiQBRjPyy4MUlyMWezdySzoW33oTTBnSnMiqmbvvhGO1FcpKWJn0M', note: 'Pre-owned 5D Mark IV Body Only listing' },
      { name: 'CamNext', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGGWOlqlc4q43TP78c4OlniDryJYsu5gXlJf-hnN_zSiSmiiJAHLS9q0SBu5rG3IwtFW3vqE2tcfW7Ho4-Fnbj2JZof0YuDvbrNEmvEcK7aOxhg6tN5ZagAZlAos6tfCgypebZHQKIqSWVKtfD96TcTswhki7mda2E9kekWTgQjaFQkL-shbkkSx7tcbhVoBr-h7JUI', note: 'Used 5D Mark IV Body Only listing' }
    ]
  },
  'nikon-d700': {
    id: 'nikon-d700',
    cameraName: 'Nikon D700',
    exactModel: 'Nikon D700 (2008, 12.1MP Full-Frame DSLR, Body Only)',
    variantNote: 'Body Only pricing (excludes MB-D10 grip or kit lens). Uses CompactFlash cards.',
    grade: 'A-',
    newRetailPriceINR: null,
    newRetailNote: 'Discontinued',
    usedMarketRangeINR: [15000, 22000],
    usedMarketRangeLabel: '₹15,000 – ₹22,000 (Body Only in India; ₹18,000–₹22,000 for good/low-shutter bodies)',
    shutterbackPriceINR: 20500,
    verificationStatus: 'verified',
    statusLabel: 'Verified Indian Market Price',
    lastVerifiedDate: '2026-12-11',
    sources: [
      { name: 'OLX India', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEAOtOaJzr57BjFn5KFBj5AN8tvVkkkVkiwmXER_JVpgCXGG_7QiB3Y6wqbbRPCLbYvNAwgrj887vcsn_hnJKgsjMxbn5tzrL_7uvEQilw4vMCiNaro14dZVk2dC-Ksr6TCtDJ9eNbW10vUP1s7Km3YNQ==', note: 'Second-hand D700 listings ₹15,000–₹25,000' },
      { name: 'Detec', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFYpTbv6P20A6MZqi746dydAzU_6ckK1ggYL2W5DqMhByyjIdB8-k2vhJ8neAuuAhFdfQa9R0gpmRLCS5KMSYUeHLmKs5wi5lshlTZN3J_IlJgIXsVbic9MQ-TcB8OoH9ytBTFxAjeiF5ZW8I37NoOhbbC-SJiSGGhWwzaUoTZrWSn0fitHyVmQbx5CaMNLsEPkRBgJSAwzOtsGHzw2Ybc=', note: 'Nikon D700 Body Only listing' },
      { name: 'JJMehta Forum', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEZUzlhG6pVpXrIU6W_MkqSvfFDQRBTjMSCVVOI9LuJdAWjCviP9lLGnz3ymZIamPmHEhSZGB0Wq00ceeAi-dl_UQOc25lTt9QB72GX78mMq2pWEewKo0Jqa90iPD0dJ56bgNhojLpLSMuIA6I=', note: 'Peer-to-peer WTS Nikon D700 body threads' }
    ]
  },
  'contax-t2': {
    id: 'contax-t2',
    cameraName: 'Contax T2',
    exactModel: 'Contax T2 (1990, Titanium 35mm Compact, Fixed Carl Zeiss 38mm f/2.8 Lens)',
    variantNote: 'Rare in domestic Indian stores; market prices depend heavily on electronics/lens barrel health and import duties.',
    grade: 'A',
    newRetailPriceINR: null,
    newRetailNote: 'Discontinued',
    usedMarketRangeINR: [120000, 180000],
    usedMarketRangeLabel: '₹1,20,000 – ₹1,80,000+ (Estimated import-adjusted reference range; not stocked across checked Indian vintage stores)',
    shutterbackPriceINR: null,
    verificationStatus: 'requires_verification',
    statusLabel: 'Requires Manual Price Verification',
    lastVerifiedDate: '2026-12-11',
    sources: [
      { name: 'Brooklyn Film Camera (Global Reference)', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFrMH-ecjgZ90o1mtrUlOThQl9c3CAE9uMuCM_LKahctK_E-1dMJnxiK2gYGDylc_Id00gk6aWBEDt1kzrVZP2tYX7-Wnc-O151licvxzFxiqEgLGFuMU_sPpY-G8ESRLXzb5XjWaU7oG0ktp2SF6tX95OgFB_dJWlg8oNLBiACIa1aj5RcuSIWD2xSJG7MVJU-RqCizqstBVVyOmPI', note: 'Global collector market benchmark ($1,500–$2,000+ equivalent)' }
    ]
  },
  'yashica-electro-35-gsn': {
    id: 'yashica-electro-35-gsn',
    cameraName: 'Yashica Electro 35 GSN',
    exactModel: 'Yashica Electro 35 GSN (1973, 35mm Rangefinder, Fixed 45mm f/1.7 Lens)',
    variantNote: 'Fixed-lens camera; tested condition includes battery/metering check.',
    grade: 'B',
    newRetailPriceINR: null,
    newRetailNote: 'Discontinued',
    usedMarketRangeINR: [7999, 14000],
    usedMarketRangeLabel: '₹7,999 – ₹14,000 (Tested/working at Indian vintage stores; untested ₹3,000–₹5,000)',
    shutterbackPriceINR: 8490,
    verificationStatus: 'verified',
    statusLabel: 'Verified Indian Market Price',
    lastVerifiedDate: '2026-12-11',
    sources: [
      { name: 'Film Cam India', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFUD1-PL3paaBmS5yUkbC12pdHqbAQoJfshsMYMSQBJxVjNA369FjZzIx_A3ZqJdOeM1YVZuPwTvUEPz5H-YQN0Eu4SvF2UO08zk-emrRS_3iloYKhuygobLw_Tx0IYMRVKxO7F8p889dLNf68bRNCgufMogU3OyPUFFe5T-eH9YSwqzEQXbcKpaE_QbXpQH8UPVu15LQrdS1Krstsl5HGKbwduvW20H0CuY7ksmw==', note: 'Film-tested Yashica Electro 35 listings ₹7,999–₹9,000' },
      { name: 'Circle Store', url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHihuFYrD-5nfNJIpDuL01ZWjb8jgHL4UHcbi9xTrTm6XI4TiO8_QVDCbzK1-7k_dDSavPSBnd52RcZzICi4QXrKDw1LlugtLUpKSPbmRL1pNRH_tt9rvM_gtgYSInX1dPN4mt6pNxCGF9cBbjOeuQe71u2270BQ5EKtn0mEtqu6g==', note: 'Indian vintage camera listing for Electro 35 GSN' }
    ]
  }
};