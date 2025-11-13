import { Controller, Get, Post, Body, UseGuards, Patch } from '@nestjs/common';
import { SubscriptionsService } from './subscriptions.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';

@Controller('subscriptions')
@UseGuards(JwtAuthGuard)
export class SubscriptionsController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  @Get('my-subscription')
  getMySubscription(@CurrentUser() user: User) {
    return this.subscriptionsService.findByUserId(user.id);
  }

  @Post('subscribe')
  subscribe(
    @CurrentUser() user: User,
    @Body() createSubscriptionDto: CreateSubscriptionDto,
  ) {
    return this.subscriptionsService.createOrUpgradeSubscription(
      user.id,
      createSubscriptionDto,
    );
  }

  @Patch('cancel')
  cancel(@CurrentUser() user: User) {
    return this.subscriptionsService.cancelSubscription(user.id);
  }
}
