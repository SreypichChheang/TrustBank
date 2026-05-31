import { Injectable } from '@nestjs/common'

@Injectable()
export class DashboardService {

  getSummary() {

    return {

      totalBalance:
        12500.50,

      income:
        3200.00,

      expense:
        800.00,

      accounts: 3,

      transfers: 15,
    }
  }
}