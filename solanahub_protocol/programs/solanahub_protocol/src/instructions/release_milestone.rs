use crate::constants::*;
use crate::errors::ErrorCode;
use crate::state::*;
use anchor_lang::prelude::*;

pub fn release_milestone(ctx: Context<ReleaseMilestone>, amount: u64) -> Result<()> {
    let escrow = &mut ctx.accounts.escrow;
    let project = &ctx.accounts.project;
    let freelancer = &mut ctx.accounts.freelancer; // Should be project.freelancer?
                                                   // In Phase 2 requirements, funds go to "freelancer's wallet".
                                                   // We should validate the receiver is indeed the assigned freelancer.

    require!(
        project.status == ProjectStatus::InProgress,
        ErrorCode::InvalidProjectState
    );
    if project.freelancer != Pubkey::default() {
        require!(
            project.freelancer == freelancer.key(),
            ErrorCode::Unauthorized
        );
    }

    // Check funds
    let funds_remaining = escrow
        .total_amount
        .checked_sub(escrow.amount_released)
        .unwrap();
    require!(funds_remaining >= amount, ErrorCode::InsufficientFunds);

    // Transfer from Escrow PDA to Freelancer
    // Transfer from Escrow PDA to Freelancer
    // Note: Since Escrow is owned by the program, we can modify lamports directly.
    // Ensure we leave enough for rent if not closing, or close if 0?
    // For now, simple transfer logic.

    **escrow.to_account_info().try_borrow_mut_lamports()? -= amount;
    **freelancer.to_account_info().try_borrow_mut_lamports()? += amount;

    escrow.amount_released = escrow.amount_released.checked_add(amount).unwrap();

    // If fully released, maybe complete project?
    if escrow.amount_released == escrow.total_amount {
        // project.status = ProjectStatus::Completed; // Need mut project for this
    }

    Ok(())
}

#[derive(Accounts)]
pub struct ReleaseMilestone<'info> {
    #[account(
        mut,
        seeds = [ESCROW_SEED, project.key().as_ref()],
        bump = escrow.bump,
        has_one = project
    )]
    pub escrow: Account<'info, Escrow>,
    #[account(
        has_one = client @ ErrorCode::Unauthorized // Only client can release
    )]
    pub project: Account<'info, Project>,
    pub client: Signer<'info>,
    /// CHECK: Verified against project.freelancer (if assigned) layout in logic
    #[account(mut)]
    pub freelancer: AccountInfo<'info>,
    pub system_program: Program<'info, System>,
}
