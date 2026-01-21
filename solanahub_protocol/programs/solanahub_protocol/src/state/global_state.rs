use anchor_lang::prelude::*;

#[account]
pub struct GlobalState {
    pub total_projects: u64,
    pub admin: Pubkey,
}

impl GlobalState {
    pub const LEN: usize = 8 + 8 + 32;
}
