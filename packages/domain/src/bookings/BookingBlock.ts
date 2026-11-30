export type BookingBlockStatus = 'held' | 'confirmed' | 'cancelled';

export type BookingBlock = {
  id: string;
  bookingId?: string;
  offerId?: string;
  jobId: string;
  talentUserId: string;
  date: string;
  startMin: number;
  endMin: number;
  role: string;
  status: BookingBlockStatus;
  studioDisplayName: string;
};

export function activeBlocks(blocks: BookingBlock[]): BookingBlock[] {
  return blocks.filter((b) => b.status === 'held' || b.status === 'confirmed');
}

export function blocksOnDate(blocks: BookingBlock[], date: string): BookingBlock[] {
  return activeBlocks(blocks).filter((b) => b.date === date);
}
