use crate::errors::ErrorCode;
use crate::state::*;
use anchor_lang::prelude::*;

pub fn reject_milestone(ctx: Context<RejectMilestone>) -> Result<()> {
    let milestone = &mut ctx.accounts.milestone;

    require!(
        milestone.status == MilestoneStatus::Submitted,
        ErrorCode::MilestoneNotPending
    );

    milestone.status = MilestoneStatus::Rejected;
    milestone.deliverable_hash = String::new(); // Clear hash or keep history? Resetting for new submission.

    Ok(())
}

#[derive(Accounts)]
pub struct RejectMilestone<'info> {
    #[account(
        mut,
        constraint = milestone.project_id == project.key()
    )]
    pub milestone: Account<'info, Milestone>,
    #[account(has_one = client @ ErrorCode::Unauthorized)]
    pub project: Account<'info, Project>,
    pub client: Signer<'info>,
}
