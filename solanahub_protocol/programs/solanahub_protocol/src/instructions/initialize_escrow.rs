use crate::constants::*;
use crate::errors::ErrorCode;
use crate::state::*;
use anchor_lang::prelude::*;
use anchor_lang::system_program;

pub fn initialize_escrow(ctx: Context<InitializeEscrow>) -> Result<()> {
    let project = &mut ctx.accounts.project;
    let escrow = &mut ctx.accounts.escrow;
    let client = &mut ctx.accounts.client;
    let system_program = &ctx.accounts.system_program;

    // Validate Status
    require!(
        project.status == ProjectStatus::Open,
        ErrorCode::InvalidProjectState
    ); // Assuming move to assigned/in_progress happens elsewhere or here?
       // Usually escrow init happens when project is fully agreed. Let's assume this locks funds and moves to InProgress for simplicity, or just ensures funds are there.
       // For now, let's say we lock funds at start or when assigned.
       // Let's stick to Open -> InProgress logic if funding implies start.

    // Transfer funds to Escrow PDA
    let cpi_context = CpiContext::new(
        system_program.to_account_info(),
        system_program::Transfer {
            from: client.to_account_info(),
            to: escrow.to_account_info(),
        },
    );
    system_program::transfer(cpi_context, project.total_budget)?;

    escrow.project = project.key();
    escrow.total_amount = project.total_budget;
    escrow.amount_released = 0;
    escrow.bump = ctx.bumps.escrow;

    project.status = ProjectStatus::InProgress; // Or FundingSecured

    Ok(())
}

#[derive(Accounts)]
pub struct InitializeEscrow<'info> {
    #[account(
        init,
        payer = client,
        space = 8 + Escrow::INIT_SPACE,
        seeds = [ESCROW_SEED, project.key().as_ref()],
        bump
    )]
    pub escrow: Account<'info, Escrow>,
    #[account(mut, has_one = client)]
    pub project: Account<'info, Project>,
    #[account(mut)]
    pub client: Signer<'info>,
    pub system_program: Program<'info, System>,
}
