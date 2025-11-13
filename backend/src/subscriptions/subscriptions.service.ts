import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { Subscription, SubscriptionPlan, SubscriptionStatus } from './entities/subscription.entity';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';

@Injectable()
export class SubscriptionsService {
  constructor(
    @InjectRepository(Subscription)
    private subscriptionsRepository: Repository<Subscription>,
    private configService: ConfigService,
  ) {}

  async createFreeTrialSubscription(userId: string): Promise<Subscription> {
    const trialDays = +this.configService.get('FREE_TRIAL_DAYS', 15);
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + trialDays);

    const subscription = this.subscriptionsRepository.create({
      userId,
      plan: SubscriptionPlan.FREE_TRIAL,
      status: SubscriptionStatus.ACTIVE,
      startDate,
      endDate,
      price: 0,
      autoRenew: false,
    });

    return this.subscriptionsRepository.save(subscription);
  }

  async createOrUpgradeSubscription(
    userId: string,
    createSubscriptionDto: CreateSubscriptionDto,
  ): Promise<Subscription> {
    const existingSubscription = await this.subscriptionsRepository.findOne({
      where: { userId },
    });

    const { plan, autoRenew = false } = createSubscriptionDto;
    const startDate = new Date();
    const endDate = new Date();
    let price = 0;

    // Calculate end date and price based on plan
    if (plan === SubscriptionPlan.MONTHLY) {
      const monthlyDays = +this.configService.get('MONTHLY_PLAN_DAYS', 30);
      endDate.setDate(endDate.getDate() + monthlyDays);
      price = 29.99; // Example price
    } else if (plan === SubscriptionPlan.YEARLY) {
      const yearlyDays = +this.configService.get('YEARLY_PLAN_DAYS', 365);
      endDate.setDate(endDate.getDate() + yearlyDays);
      price = 299.99; // Example price (save ~17%)
    } else {
      throw new BadRequestException('Invalid plan type');
    }

    if (existingSubscription) {
      existingSubscription.plan = plan;
      existingSubscription.status = SubscriptionStatus.ACTIVE;
      existingSubscription.startDate = startDate;
      existingSubscription.endDate = endDate;
      existingSubscription.price = price;
      existingSubscription.autoRenew = autoRenew;

      return this.subscriptionsRepository.save(existingSubscription);
    }

    const subscription = this.subscriptionsRepository.create({
      userId,
      plan,
      status: SubscriptionStatus.ACTIVE,
      startDate,
      endDate,
      price,
      autoRenew,
    });

    return this.subscriptionsRepository.save(subscription);
  }

  async findByUserId(userId: string): Promise<Subscription> {
    return this.subscriptionsRepository.findOne({
      where: { userId },
    });
  }

  async checkAndUpdateExpiredSubscriptions(): Promise<void> {
    const expiredSubscriptions = await this.subscriptionsRepository
      .createQueryBuilder('subscription')
      .where('subscription.endDate < :now', { now: new Date() })
      .andWhere('subscription.status = :status', { status: SubscriptionStatus.ACTIVE })
      .getMany();

    for (const subscription of expiredSubscriptions) {
      subscription.status = SubscriptionStatus.EXPIRED;
      await this.subscriptionsRepository.save(subscription);
    }
  }

  async cancelSubscription(userId: string): Promise<Subscription> {
    const subscription = await this.findByUserId(userId);
    if (!subscription) {
      throw new BadRequestException('No subscription found');
    }

    subscription.status = SubscriptionStatus.CANCELLED;
    subscription.autoRenew = false;

    return this.subscriptionsRepository.save(subscription);
  }
}
