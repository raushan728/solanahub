use crate::constants::*;
use crate::errors::ErrorCode;
use crate::state::*;
use anchor_lang::prelude::*;

pub fn create_project(
    ctx: Context<CreateProject>,
    project_id: String,
    title: String,
    description_hash: String,
    total_budget: u64,
    deadline: i64,
    freelancer: Pubkey,
) -> Result<()> {
    require!(title.len() <= MAX_TITLE_LENGTH, ErrorCode::TitleTooLong);
    require!(
        deadline > Clock::get()?.unix_timestamp,
        ErrorCode::InvalidDeadline
    );

    let project = &mut ctx.accounts.project;
    let global_state = &mut ctx.accounts.global_state;

    project.project_id = project_id.clone();
    project.client = *ctx.accounts.client.key;
    project.freelancer = freelancer; // Set the freelancer
    project.title = title;
    project.description_hash = description_hash;
    project.total_budget = total_budget;
    project.allocated_budget = 0;
    project.status = ProjectStatus::Open;
    project.deadline = deadline;
    project.created_at = Clock::get()?.unix_timestamp;
    project.bump = ctx.bumps.project;

    // Increment global counter
    global_state.total_projects = global_state
        .total_projects
        .checked_add(1)
        .ok_or(ErrorCode::Overflow)?;

    emit!(ProjectCreatedEvent {
        project_id,
        client: *ctx.accounts.client.key,
        total_budget,
        deadline,
    });

    Ok(())
}

#[derive(Accounts)]
#[instruction(project_id: String)]
pub struct CreateProject<'info> {
    #[account(
        init,
        payer = client,
        space = 8 + Project::INIT_SPACE,
        seeds = [PROJECT_SEED, client.key().as_ref(), project_id.as_bytes()],
        bump
    )]
    pub project: Account<'info, Project>,
    #[account(mut, seeds = [GLOBAL_STATE_SEED], bump)]
    pub global_state: Account<'info, GlobalState>,
    #[account(mut)]
    pub client: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[event]
pub struct ProjectCreatedEvent {
    pub project_id: String,
    pub client: Pubkey,
    pub total_budget: u64,
    pub deadline: i64,
}
