use anchor_lang::prelude::*;

pub mod constants;
pub mod errors;
pub mod instructions;
pub mod state;

use instructions::*;

declare_id!("4JFu4JaG1QxThVWygv7HbXnfuD3BnUSom9Mc5agLBfFH");

#[program]
pub mod solanahub_protocol {
    use super::*;

    pub fn initialize_global_state(ctx: Context<InitializeGlobalState>) -> Result<()> {
        instructions::initialize_global_state(ctx)
    }

    pub fn create_project(
        ctx: Context<CreateProject>,
        project_id: String,
        title: String,
        description_hash: String,
        total_budget: u64,
        deadline: i64,
        freelancer: Pubkey,
    ) -> Result<()> {
        instructions::create_project(
            ctx,
            project_id,
            title,
            description_hash,
            total_budget,
            deadline,
            freelancer,
        )
    }

    pub fn initialize_escrow(ctx: Context<InitializeEscrow>) -> Result<()> {
        instructions::initialize_escrow(ctx)
    }

    pub fn release_milestone(ctx: Context<ReleaseMilestone>, amount: u64) -> Result<()> {
        instructions::release_milestone(ctx, amount)
    }

    pub fn submit_deliverable(
        ctx: Context<SubmitDeliverable>,
        deliverable_hash: String,
    ) -> Result<()> {
        instructions::submit_deliverable(ctx, deliverable_hash)
    }

    pub fn approve_milestone(ctx: Context<ApproveMilestone>) -> Result<()> {
        instructions::approve_milestone(ctx)
    }

    pub fn reject_milestone(ctx: Context<RejectMilestone>) -> Result<()> {
        instructions::reject_milestone(ctx)
    }

    pub fn create_milestone(
        ctx: Context<CreateMilestone>,
        milestone_index: u8,
        title: String,
        amount: u64,
    ) -> Result<()> {
        instructions::create_milestone(ctx, milestone_index, title, amount)
    }
}
