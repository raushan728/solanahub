use anchor_lang::prelude::*;

#[error_code]
pub enum ErrorCode {
    #[msg("The title is too long.")]
    TitleTooLong,
    #[msg("The deadline must be in the future.")]
    InvalidDeadline,
    #[msg("You are not authorized to perform this action.")]
    Unauthorized,
    #[msg("Arithmetic overflow.")]
    Overflow,
    #[msg("Project is not in a valid state for this action.")]
    InvalidProjectState,
    #[msg("Milestone not found.")]
    MilestoneNotFound,
    #[msg("Milestone is not pending.")]
    MilestoneNotPending,
    #[msg("Insufficient funds in escrow.")]
    InsufficientFunds,
}
