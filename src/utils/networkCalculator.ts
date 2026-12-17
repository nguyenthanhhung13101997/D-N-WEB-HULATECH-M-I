import type { CartItem } from '../types/store';

export interface NetworkSizingInput {
  lanNodes: number;
  poeDevices: number; // IP cameras + Wi-Fi APs
  avgCableMeters: number;
  cableGrade: 'cat6-commscope' | 'cat6-norden';
}

export interface NetworkSizingRecommendation {
  totalCableMeters: number;
  cableBoxes305m: number;
  totalPortsNeeded: number;
  recommendedSwitchCount: number;
  estimatedPoeWatts: number;
  recommendedRackId: string;
  recommendedRackLabel: string;
  recommendedCableId: string;
  recommendedSwitchId: string;
  recommendedPatchPanelId: string;
  recommendedPduId: string;
  items: CartItem[];
}

/**
 * Pure B2B ELV infrastructure estimator:
 * Calculates cable boxes (305m/box with 15% slack), PoE+ switch count & wattage,
 * patch panels, PDU, and rack U-size based on real project inputs.
 */
export function calculateNetworkSizing(input: NetworkSizingInput): NetworkSizingRecommendation {
  const lanNodes = Math.max(0, Math.min(240, Math.round(input.lanNodes)));
  const poeDevices = Math.max(0, Math.min(96, Math.round(input.poeDevices)));
  const avgCableMeters = Math.max(10, Math.min(90, Math.round(input.avgCableMeters)));

  const totalEndpoints = Math.max(1, lanNodes + poeDevices);
  // Standard 15% cabling slack for risers, patch bends, and rack dressing
  const totalCableMeters = Math.ceil(totalEndpoints * avgCableMeters * 1.15);
  const cableBoxes305m = Math.max(1, Math.ceil(totalCableMeters / 305));

  // Reserve 20% spare ports for uplink & expansion
  const totalPortsNeeded = Math.ceil(totalEndpoints * 1.2);
  const recommendedSwitchCount = Math.max(1, Math.ceil(totalPortsNeeded / 24));
  // Average 15.4W per PoE+ camera / Wi-Fi 7 AP with 20% thermal headroom
  const estimatedPoeWatts = Math.ceil(poeDevices * 15.4 * 1.2);

  let recommendedRackId = 'tu-rack-6u-d400-maxtel';
  let recommendedRackLabel = 'Tủ Rack 6U D400 treo tường';
  if (totalPortsNeeded > 48 || recommendedSwitchCount >= 3) {
    recommendedRackId = 'tu-rack-20u-d600-maxtel';
    recommendedRackLabel = 'Tủ Rack 20U D600 cửa lưới';
  } else if (totalPortsNeeded > 16 || recommendedSwitchCount >= 2) {
    recommendedRackId = 'tu-rack-10u-d500-maxtel';
    recommendedRackLabel = 'Tủ Rack 10U D500 treo tường';
  }

  const recommendedCableId =
    input.cableGrade === 'cat6-norden'
      ? 'cap-mang-cat6-norden-23awg'
      : 'cap-mang-cat6-commscope-1427254-6';
  const recommendedSwitchId = 'switch-poe-24-port-cisco';
  const recommendedPatchPanelId = 'patch-panel-24-port-commscope';
  const recommendedPduId = 'thanh-nguon-pdu-6-cong';

  const patchPanelQty = Math.max(1, Math.ceil(totalEndpoints / 24));

  const items: CartItem[] = [
    { productId: recommendedCableId, quantity: cableBoxes305m },
    { productId: recommendedSwitchId, quantity: recommendedSwitchCount },
    { productId: recommendedRackId, quantity: 1 },
    { productId: recommendedPatchPanelId, quantity: patchPanelQty },
    { productId: recommendedPduId, quantity: 1 },
  ];

  return {
    totalCableMeters,
    cableBoxes305m,
    totalPortsNeeded,
    recommendedSwitchCount,
    estimatedPoeWatts,
    recommendedRackId,
    recommendedRackLabel,
    recommendedCableId,
    recommendedSwitchId,
    recommendedPatchPanelId,
    recommendedPduId,
    items,
  };
}
