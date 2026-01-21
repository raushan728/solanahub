use anchor_lang::prelude::*;

declare_id!("Fg6PaFpoGXkYsidMpWTK6W2BeZ7FEfcYkg476zPFsLnS");

#[program]
pub mod solanahub_protocol {
    use super::*;

    pub fn initialize_global_state(ctx: Context<InitializeGlobalState>) -> Result<()> {
        let global_state = &mut ctx.accounts.global_state;
        global_state.total_projects = 0;
        global_state.admin = *ctx.accounts.admin.key;
        Ok(())
    }

    pub fn create_project(
        ctx: Context<CreateProject>,
        project_id: String,
        title: String,
        description_hash: String,
        total_budget: u64,
        deadline: i64,
    ) -> Result<()> {
        let project = &mut ctx.accounts.project;
        let global_state = &mut ctx.accounts.global_state;

        require!(title.len() <= 50, ErrorCode::TitleTooLong);
        require!(deadline > Clock::get()?.unix_timestamp, ErrorCode::InvalidDeadline);

        project.project_id = project_id.clone();
        project.client = *ctx.accounts.client.key;
        project.freelancer = Pubkey::default(); // Initially no freelancer
        project.title = title;
        project.description_hash = description_hash;
        project.total_budget = total_budget;
        project.status = ProjectStatus::Open;
        project.deadline = deadline;
        project.created_at = Clock::get()?.unix_timestamp;

        // Increment global counter
        global_state.total_projects = global_state.total_projects.checked_add(1).unwrap();

        emit!(ProjectCreatedEvent {
            project_id,
            client: *ctx.accounts.client.key,
            total_budget,
            deadline,
        });

        Ok(())
    }
}

#[derive(Accounts)]
pub struct InitializeGlobalState<'info> {
    #[account(
        init,
        payer = admin,
        space = 8 + 8 + 32,
        seeds = [b"global_state"],
        bump
    )]
    pub global_state: Account<'info, GlobalState>,
    #[account(mut)]
    pub admin: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
#[instruction(project_id: String)]
pub struct CreateProject<'info> {
    #[account(
        init,
        payer = client,
        space = 8 + 4 + 32 + 32 + (4 + 50) + (4 + 64) + 8 + 1 + 8 + 8, // Approx space calculation
        seeds = [b"project", client.key().as_ref(), project_id.as_bytes()],
        bump
    )]
    pub project: Account<'info, Project>,
    #[account(mut, seeds = [b"global_state"], bump)]
    pub global_state: Account<'info, GlobalState>,
    #[account(mut)]
    pub client: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[account]
pub struct GlobalState {
    pub total_projects: u64,
    pub admin: Pubkey,
}

#[account]
pub struct Project {
    pub project_id: String,       // ID generated off-chain/on-chain sync
    pub client: Pubkey,
    pub freelancer: Pubkey,
    pub title: String,            // Max 50 chars
    pub description_hash: String, // IPFS Hash or similar
    pub total_budget: u64,
    pub status: ProjectStatus,
    pub deadline: i64,
    pub created_at: i64,
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone, PartialEq, Eq)]
pub enum ProjectStatus {
    Open,
    Assigned,
    InProgress,
    Completed,
    Disputed,
    Cancelled,
}

#[event]
pub struct ProjectCreatedEvent {
    pub project_id: String,
    pub client: Pubkey,
    pub total_budget: u64,
    pub deadline: i64,
}

#[error_code]
pub enum ErrorCode {
    #[msg("The title is too long.")]
    TitleTooLong,
    #[msg("The deadline must be in the future.")]
    InvalidDeadline,
    #[msg("You are not authorized to perform this action.")]
    Unauthorized,
}
