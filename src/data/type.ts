export interface SegmentItem {
  id: number;
  originAndDestinationPair: {
    destination: {
      code: string;
      displayName: string;
      url: string;
    };
    destinationCity: string;
    origin: {
      code: string;
      displayName: string;
      url: string;
    };
    originCity: string;
  };
}

export interface BookingData {
  shipReference: string;
  shipToken: string;
  canIssueTicketChecking: boolean;
  expiryTime: string;
  duration: number;
  segments: SegmentItem[];
}
