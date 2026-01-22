use crate::errors::ErrorCode;
use crate::state::{Escrow, Project, ProjectStatus};
use anchor_lang::prelude::*;

#[derive(Accounts)]
#[instruction(project_id: u64)]
pub struct InitializeEscrow<'info> {
    #[account(
        mut,
        seeds = [b"project", project_id.to_le_bytes().as_ref()],
        bump,
        constraint = project.status == ProjectStatus::Assigned @ ErrorCode::InvalidProjectStatus
    )]
    pub project: Account<'info, Project>,

    #[account(
        init,
        payer = client,
        space = 8 + Escrow::INIT_SPACE,
        seeds = [b"escrow", project_id.to_le_bytes().as_ref()],
        bump
    )]
    pub escrow: Account<'info, Escrow>,

    #[account(mut, constraint = client.key() == project.client @ ErrorCode::Unauthorized)]
    pub client: Signer<'info>,

    pub system_program: Program<'info, System>,
}

pub fn handler_initialize_escrow(
    ctx: Context<InitializeEscrow>,
    project_id: u64,
    milestone_amounts: Vec<u64>,
) -> Result<()> {
    let project = &mut ctx.accounts.project;
    let escrow = &mut ctx.accounts.escrow;

    // Verify milestone amounts equal total budget
    let total_milestone_amount: u64 = milestone_amounts.iter().sum();
    require!(
        total_milestone_amount == project.total_budget,
        ErrorCode::InsufficientBalance // Reusing error code, vague but works
    );
    require!(
        milestone_amounts.len() == project.milestone_count as usize,
        ErrorCode::InvalidMilestoneCount
    );

    escrow.project_id = project_id;
    escrow.project_pda = project.key();
    escrow.client = project.client;
    escrow.freelancer = project.freelancer;
    escrow.total_amount = project.total_budget;
    escrow.amount_released = 0;
    escrow.milestone_amounts = milestone_amounts;
    escrow.bump = ctx.bumps.escrow;

    project.status = ProjectStatus::InProgress;

    Ok(())
}
