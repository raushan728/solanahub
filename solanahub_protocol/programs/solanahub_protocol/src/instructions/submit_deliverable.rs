use crate::constants::*;
use crate::errors::ErrorCode;
use crate::state::*;
use anchor_lang::prelude::*;

pub fn submit_deliverable(ctx: Context<SubmitDeliverable>, deliverable_hash: String) -> Result<()> {
    let milestone = &mut ctx.accounts.milestone;
    let project = &ctx.accounts.project;

    // Check auth
    require!(
        project.freelancer == *ctx.accounts.freelancer.key,
        ErrorCode::Unauthorized
    );
    require!(
        milestone.status == MilestoneStatus::Pending
            || milestone.status == MilestoneStatus::Rejected,
        ErrorCode::InvalidProjectState
    );

    milestone.deliverable_hash = deliverable_hash;
    milestone.status = MilestoneStatus::Submitted;
    milestone.can_release_at = Clock::get()?.unix_timestamp + AUTO_RELEASE_DELAY;

    Ok(())
}

#[derive(Accounts)]
pub struct SubmitDeliverable<'info> {
    #[account(
        mut,
        seeds = [MILESTONE_SEED, project.key().as_ref(), &[milestone.milestone_id]],
        bump = milestone.bump,
        constraint = milestone.project_id == project.key() @ ErrorCode::Unauthorized
    )]
    pub milestone: Account<'info, Milestone>,
    pub project: Account<'info, Project>, // To check freelancer
    pub freelancer: Signer<'info>,
}
