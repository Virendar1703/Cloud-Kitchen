import { IsEnum, IsOptional, IsBoolean } from 'class-validator';
import { SubscriptionPlan } from '../entities/subscription.entity';

export class CreateSubscriptionDto {
  @IsEnum(SubscriptionPlan)
  plan: SubscriptionPlan;

  @IsOptional()
  @IsBoolean()
  autoRenew?: boolean;
}
