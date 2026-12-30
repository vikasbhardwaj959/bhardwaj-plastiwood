/**
 * Centralized catalog image URLs for Bhardwaj Plastiwood.
 * Product photos sourced from Rajshri Plastiwood's IndiaMART store
 * (indiamart.com/rajshri-plastiwood), downloaded 30 Dec 2026 and
 * hosted locally under /src/assets/images/raj-*.jpg.
 */

export const CATALOG_IMAGES = {
  about:
    'https://www.rajshriplastiwood.com/storage/app/public/about_company/about_1725612520.jpg',

  hero: {
    wpcDoors:
      'https://bhardwaj-plastiwood.ai.studio/assets/exterior_wpc_louvers_1798358823219-BkQv6I5T.jpg',
    upvcWindows: '/src/assets/images/raj-upvc-casement-window.jpg',
    modularInteriors: '/src/assets/images/kitchen-after-plastiwood.jpg',
  },

  projects: {
    villaElevation:
      'https://bhardwaj-plastiwood.ai.studio/assets/exterior_wpc_louvers_1798358823219-BkQv6I5T.jpg',
    cncEntrance:
      'https://www.rajshriplastiwood.com/storage/app/public/product/product_1725960153.jpg',
    commercialInteriors:
      'https://bhardwaj-plastiwood.ai.studio/assets/wpc_fluted_louvers_1798358823238-CdOYCxbP.jpg',
  },

  showcases: {
    kitchenAfter: '/src/assets/images/kitchen-after-plastiwood.jpg',
    kitchenBefore: '/src/assets/images/kitchen-before-plywood.jpg',
    pvcCharcoalLouvers:
      'https://bhardwaj-plastiwood.ai.studio/assets/pvc_charcoal_louvers_1798358824475-BbnZdX8e.jpg',
    wpcFlutedLouvers: '/src/assets/images/raj-wpc-fluted-wall-louvers.jpg',
    exteriorWpcLouvers:
      'https://bhardwaj-plastiwood.ai.studio/assets/exterior_wpc_louvers_1798358823219-BkQv6I5T.jpg',
  },

  brochures: {
    wpc: 'https://bhardwaj-plastiwood.ai.studio/images/brochures/wpc-brochure.jpg',
    pvc: 'https://bhardwaj-plastiwood.ai.studio/images/brochures/pvc-brochure.jpg',
    upvc: 'https://bhardwaj-plastiwood.ai.studio/images/brochures/upvc-brochure.jpg',
  },

  products: {
    // uPVC Range (Rajshri IndiaMART photos)
    'upvc-casement-window': '/src/assets/images/raj-upvc-casement-window.jpg',
    'upvc-sliding-window': '/src/assets/images/raj-upvc-sliding-window.jpg',
    'upvc-casement-door': '/src/assets/images/raj-upvc-casement-door.jpg',
    'upvc-sliding-door': '/src/assets/images/raj-var-25track.jpg',
    'upvc-profiles': '/src/assets/images/raj-upvc-profiles.jpg',

    // WPC Range (Rajshri IndiaMART photos)
    'wpc-door-frame': '/src/assets/images/raj-wpc-door-frame.jpg',
    'cnc-design-wpc-door': '/src/assets/images/raj-cnc-design-wpc-door.jpg',
    'wpc-solid-door': '/src/assets/images/raj-wpc-solid-door.jpg',
    'wpc-sheet-board': '/src/assets/images/raj-wpc-sheet-board.jpg',
    'wpc-jali-grills': '/src/assets/images/raj-wpc-jali-grills.jpg',
    'wpc-modular-kitchen': '/src/assets/images/raj-var-lshape-kitchen.jpg',
    'wpc-fluted-wall-louvers': '/src/assets/images/raj-wpc-fluted-wall-louvers.jpg',
    'exterior-wpc-louvers':
      'https://bhardwaj-plastiwood.ai.studio/assets/exterior_wpc_louvers_1798358823219-BkQv6I5T.jpg',

    // PVC Range (Rajshri IndiaMART photos)
    'pvc-wall-paneling': '/src/assets/images/raj-var-ceiling.jpg',
    'pvc-charcoal-louvers':
      'https://bhardwaj-plastiwood.ai.studio/assets/pvc_charcoal_louvers_1798358824475-BbnZdX8e.jpg',
    'pvc-sheet-board': '/src/assets/images/raj-pvc-sheet-board.jpg',
    'moulded-pvc-door': '/src/assets/images/raj-moulded-pvc-door.jpg',
    'prelam-pvc-door': '/src/assets/images/raj-prelam-pvc-door.jpg',
    'pvc-modular-kitchen': '/src/assets/images/raj-pvc-modular-kitchen.jpg',
  },

  // Additional variant photos for product specification modals (Rajshri IndiaMART)
  variants: {
    'upvc-sliding-window': [
      { label: '2-Track Window', url: '/src/assets/images/raj-upvc-sliding-window.jpg' },
      { label: '2.5-Track Window', url: '/src/assets/images/raj-var-25track.jpg' },
      { label: '3-Track Window', url: '/src/assets/images/raj-var-3track.jpg' },
      { label: '3-Track Window with Net', url: '/src/assets/images/raj-var-3track-net.jpg' },
    ],
    'wpc-solid-door': [
      { label: 'Moulded Solid WPC Door', url: '/src/assets/images/raj-wpc-solid-door.jpg' },
      { label: 'Hot Press WPC Door', url: '/src/assets/images/raj-var-hotpress.jpg' },
      { label: 'Modern WPC Door', url: '/src/assets/images/raj-var-modern-wpc.jpg' },
      { label: 'White Engraved WPC Door', url: '/src/assets/images/raj-var-engraved.jpg' },
    ],
    'moulded-pvc-door': [
      { label: 'Moulded PVC Door', url: '/src/assets/images/raj-moulded-pvc-door.jpg' },
      { label: 'Solid Panel Door', url: '/src/assets/images/raj-var-solid-panel.jpg' },
      { label: 'PVC Moulded Doors', url: '/src/assets/images/raj-var-moulded-pvc.jpg' },
    ],
    'prelam-pvc-door': [
      { label: 'Prelam Solid Panel Door', url: '/src/assets/images/raj-prelam-pvc-door.jpg' },
      { label: 'Brown Solid Panel Door', url: '/src/assets/images/raj-var-brown-panel.jpg' },
    ],
    'pvc-wall-paneling': [
      { label: 'PVC False Ceiling (Honeycomb)', url: '/src/assets/images/raj-var-ceiling.jpg' },
      { label: 'Textured PVC Sheet', url: '/src/assets/images/raj-pvc-sheet-board.jpg' },
      { label: 'PVC Lamination Sheet', url: '/src/assets/images/raj-var-lamination-sheet.jpg' },
    ],
    'wpc-jali-grills': [
      { label: 'WPC Jali / Decorative Grills', url: '/src/assets/images/raj-wpc-jali-grills.jpg' },
      { label: 'PVC Wire Mesh Door', url: '/src/assets/images/raj-var-wire-mesh.jpg' },
      {
        label: 'Exterior WPC Louvers',
        url: 'https://bhardwaj-plastiwood.ai.studio/assets/exterior_wpc_louvers_1798358823219-BkQv6I5T.jpg',
      },
    ],
    'wpc-modular-kitchen': [
      { label: 'L-Shape Modular Kitchen', url: '/src/assets/images/raj-var-lshape-kitchen.jpg' },
      { label: 'PVC Cupboard Wardrobe', url: '/src/assets/images/raj-var-cupboard.jpg' },
      { label: 'Plastiwood Kitchen (After)', url: '/src/assets/images/kitchen-after-plastiwood.jpg' },
    ],
    'wpc-fluted-wall-louvers': [
      { label: 'WPC/PVC Louvers', url: '/src/assets/images/raj-wpc-fluted-wall-louvers.jpg' },
      {
        label: 'WPC Fluted Louvers (Interior)',
        url: 'https://bhardwaj-plastiwood.ai.studio/assets/wpc_fluted_louvers_1798358823238-CdOYCxbP.jpg',
      },
      {
        label: 'PVC Charcoal Louvers',
        url: 'https://bhardwaj-plastiwood.ai.studio/assets/pvc_charcoal_louvers_1798358824475-BbnZdX8e.jpg',
      },
    ],
    'pvc-charcoal-louvers': [
      {
        label: 'PVC Charcoal Louvers',
        url: 'https://bhardwaj-plastiwood.ai.studio/assets/pvc_charcoal_louvers_1798358824475-BbnZdX8e.jpg',
      },
      { label: 'WPC/PVC Louvers', url: '/src/assets/images/raj-wpc-fluted-wall-louvers.jpg' },
      { label: 'PVC False Ceiling (Honeycomb)', url: '/src/assets/images/raj-var-ceiling.jpg' },
    ],
    'exterior-wpc-louvers': [
      {
        label: 'Exterior WPC Louvers',
        url: 'https://bhardwaj-plastiwood.ai.studio/assets/exterior_wpc_louvers_1798358823219-BkQv6I5T.jpg',
      },
      { label: 'WPC/PVC Louvers', url: '/src/assets/images/raj-wpc-fluted-wall-louvers.jpg' },
      { label: 'WPC Jali / Decorative Grills', url: '/src/assets/images/raj-wpc-jali-grills.jpg' },
    ],
    'upvc-casement-window': [
      { label: 'Casement Window', url: '/src/assets/images/raj-upvc-casement-window.jpg' },
      { label: '3-Track Sliding Window', url: '/src/assets/images/raj-var-3track.jpg' },
      { label: '2-Track Sliding Window', url: '/src/assets/images/raj-upvc-sliding-window.jpg' },
    ],
    'upvc-casement-door': [
      { label: 'uPVC Casement Door', url: '/src/assets/images/raj-upvc-casement-door.jpg' },
      { label: 'uPVC Sliding Door', url: '/src/assets/images/raj-var-25track.jpg' },
    ],
    'upvc-sliding-door': [
      { label: 'uPVC Sliding Door', url: '/src/assets/images/raj-var-25track.jpg' },
      { label: 'uPVC Casement Door', url: '/src/assets/images/raj-upvc-casement-door.jpg' },
    ],
    'upvc-profiles': [
      { label: 'uPVC Profile', url: '/src/assets/images/raj-upvc-profiles.jpg' },
      { label: 'Casement Window (Profile in Use)', url: '/src/assets/images/raj-upvc-casement-window.jpg' },
    ],
    'wpc-door-frame': [
      { label: 'WPC Door Frame (Chaukhat)', url: '/src/assets/images/raj-wpc-door-frame.jpg' },
      { label: 'Brown WPC Door Frame', url: '/src/assets/images/raj-var-frame-brown.jpg' },
      { label: '75 x 50 WPC Frame', url: '/src/assets/images/raj-var-frame-75x50.jpg' },
    ],
    'cnc-design-wpc-door': [
      { label: 'CNC Design WPC Door', url: '/src/assets/images/raj-cnc-design-wpc-door.jpg' },
      { label: 'Hot Press WPC Door', url: '/src/assets/images/raj-var-hotpress.jpg' },
      { label: 'Modern WPC Door', url: '/src/assets/images/raj-var-modern-wpc.jpg' },
    ],
    'wpc-sheet-board': [
      { label: 'Laminated PVC Sheets', url: '/src/assets/images/raj-wpc-sheet-board.jpg' },
      { label: 'PVC Lamination Sheet', url: '/src/assets/images/raj-var-lamination-sheet.jpg' },
      { label: 'Colored PVC Sheet', url: '/src/assets/images/raj-var-colored-sheet.jpg' },
    ],
    'pvc-sheet-board': [
      { label: 'Textured PVC Sheet', url: '/src/assets/images/raj-pvc-sheet-board.jpg' },
      { label: 'Laminated PVC Sheets', url: '/src/assets/images/raj-wpc-sheet-board.jpg' },
      { label: 'Colored PVC Sheet', url: '/src/assets/images/raj-var-colored-sheet.jpg' },
    ],
    'pvc-modular-kitchen': [
      { label: 'PVC Modular Kitchen', url: '/src/assets/images/raj-pvc-modular-kitchen.jpg' },
      { label: 'PVC Cup Board', url: '/src/assets/images/raj-var-cupboard.jpg' },
      { label: 'L-Shape Modular Kitchen', url: '/src/assets/images/raj-var-lshape-kitchen.jpg' },
    ],
  },
};

export default CATALOG_IMAGES;
