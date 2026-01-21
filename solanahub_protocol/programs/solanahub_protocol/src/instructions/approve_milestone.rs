use crate::constants::*;
use crate::errors::ErrorCode;
use crate::state::*;
use anchor_lang::prelude::*;

pub fn approve_milestone(ctx: Context<ApproveMilestone>) -> Result<()> {
    let milestone = &mut ctx.accounts.milestone;
    let escrow = &mut ctx.accounts.escrow;
    let freelancer = &ctx.accounts.freelancer;

    require!(
        milestone.status == MilestoneStatus::Submitted,
        ErrorCode::MilestoneNotPending
    );

    // Update Status
    milestone.status = MilestoneStatus::Approved;

    // Release Funds
    let amount = milestone.amount;
    let funds_remaining = escrow
        .total_amount
        .checked_sub(escrow.amount_released)
        .unwrap();
    require!(funds_remaining >= amount, ErrorCode::InsufficientFunds);

    **escrow.to_account_info().try_borrow_mut_lamports()? -= amount;
    **freelancer.to_account_info().try_borrow_mut_lamports()? += amount;

    escrow.amount_released = escrow.amount_released.checked_add(amount).unwrap();

    Ok(())
}

#[derive(Accounts)]
pub struct ApproveMilestone<'info> {
    #[account(
        mut,
        seeds = [MILESTONE_SEED, project.key().as_ref(), &[milestone.milestone_id]],
        bump = milestone.bump,
        constraint = milestone.project_id == project.key() @ ErrorCode::Unauthorized
    )]
    pub milestone: Account<'info, Milestone>,
    #[account(
        mut,
        seeds = [ESCROW_SEED, project.key().as_ref()],
        bump = escrow.bump,
    )]
    pub escrow: Account<'info, Escrow>,
    #[account(
        has_one = client @ ErrorCode::Unauthorized
    )]
    pub project: Account<'info, Project>,
    pub client: Signer<'info>,
    /// CHECK: Must match project.freelancer
    #[account(
        mut,
        constraint = freelancer.key() == project.freelancer
    )]
    pub freelancer: AccountInfo<'info>,
    pub system_program: Program<'info, System>,
}
