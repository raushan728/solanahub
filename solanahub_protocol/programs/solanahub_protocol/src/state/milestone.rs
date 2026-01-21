use crate::constants::MAX_DESC_HASH_LENGTH;
use anchor_lang::prelude::*;

#[account]
#[derive(InitSpace)]
pub struct Milestone {
    pub project_id: Pubkey, // Should be project pubkey
    pub milestone_id: u8,
    pub amount: u64,
    pub status: MilestoneStatus,
    #[max_len(MAX_DESC_HASH_LENGTH)]
    pub deliverable_hash: String,
    pub can_release_at: i64, // For auto-release
    pub bump: u8,
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone, PartialEq, Eq, InitSpace)]
pub enum MilestoneStatus {
    Pending,
    Submitted,
    Approved,
    Rejected,
}
