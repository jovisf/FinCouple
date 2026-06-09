import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { BudgetModule } from './budget/budget.module';

@Module({
  imports: [UserModule, BudgetModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
