use anchor_lang::prelude::*;

#[account]
#[derive(InitSpace)]
pub struct Escrow {
    pub project: Pubkey,
    pub bump: u8,
    pub total_amount: u64,
    pub amount_released: u64,
}
