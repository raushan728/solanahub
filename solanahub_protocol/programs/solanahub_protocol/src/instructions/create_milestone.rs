use crate::constants::*;
use crate::errors::ErrorCode;
use crate::state::*;
use anchor_lang::prelude::*;

pub fn create_milestone(
    ctx: Context<CreateMilestone>,
    milestone_index: u8,
    title: String,
    amount: u64,
) -> Result<()> {
    let project = &mut ctx.accounts.project;
    let milestone = &mut ctx.accounts.milestone;

    // Validate budget
    let new_allocation = project
        .allocated_budget
        .checked_add(amount)
        .ok_or(ErrorCode::Overflow)?;
    require!(
        new_allocation <= project.total_budget,
        ErrorCode::InsufficientFunds
    );

    project.allocated_budget = new_allocation;

    milestone.project_id = project.key();
    milestone.milestone_id = milestone_index;
    milestone.amount = amount;
    milestone.status = MilestoneStatus::Pending;
    milestone.can_release_at = 0;
    milestone.bump = ctx.bumps.milestone;

    Ok(())
}

#[derive(Accounts)]
#[instruction(milestone_index: u8)]
pub struct CreateMilestone<'info> {
    #[account(
        init,
        payer = client,
        space = 8 + Milestone::INIT_SPACE,
        seeds = [MILESTONE_SEED, project.key().as_ref(), &[milestone_index]],
        bump
    )]
    pub milestone: Account<'info, Milestone>,
    #[account(
        mut,
        has_one = client @ ErrorCode::Unauthorized
    )]
    pub project: Account<'info, Project>,
    #[account(mut)]
    pub client: Signer<'info>,
    pub system_program: Program<'info, System>,
}
