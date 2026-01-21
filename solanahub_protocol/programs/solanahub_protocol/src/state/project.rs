use crate::constants::*;
use anchor_lang::prelude::*;

#[account]
#[derive(InitSpace)]
pub struct Project {
    #[max_len(MAX_ID_LENGTH)]
    pub project_id: String,
    pub client: Pubkey,
    pub freelancer: Pubkey,
    #[max_len(MAX_TITLE_LENGTH)]
    pub title: String,
    #[max_len(MAX_DESC_HASH_LENGTH)]
    pub description_hash: String,
    pub total_budget: u64,
    pub allocated_budget: u64, // Track sum of milestone amounts
    pub status: ProjectStatus,
    pub deadline: i64,
    pub created_at: i64,
    pub bump: u8,
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone, PartialEq, Eq, InitSpace)]
pub enum ProjectStatus {
    Open,
    Assigned,
    InProgress,
    Completed,
    Disputed,
    Cancelled,
}
