import { Injectable }
from '@nestjs/common'

@Injectable()
export class DashboardService {

  getSummary() {

    return {

      totalBalance: 12000,

      income: 3500,

      expense: 800,
    }
  }
}