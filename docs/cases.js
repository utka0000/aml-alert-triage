window.TRIAGE = {
 "source": "HI-Small_Trans.csv",
 "drafter": "template",
 "statements_passing_checks": 1.0,
 "queue_size": 500,
 "cases": [
  {
   "rank": 1,
   "score": 0.9947,
   "evidence": {
    "alert_id": "A0001",
    "account": "0116715-80D41E7A0",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Share of payments made by ACH on the alert day",
     "Number of currencies used over three days",
     "Outgoing: largest single payment on the alert day",
     "Share of payments made by ACH over three days",
     "Incoming: largest single payment on the alert day"
    ],
    "rules_triggered": [],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-10 03:33",
      "from": "0127593-80A3DE9A0",
      "to": "0116715-80D41E7A0",
      "amount_paid": 16409.59,
      "currency_paid": "US Dollar",
      "amount_received": 16409.59,
      "currency_received": "US Dollar",
      "usd": 16409.59,
      "method": "ACH"
     },
     {
      "id": "T2",
      "time": "2022-09-10 10:21",
      "from": "0116715-80D41E7A0",
      "to": "0017854-811AF2F80",
      "amount_paid": 12715.37,
      "currency_paid": "Euro",
      "amount_received": 12715.37,
      "currency_received": "Euro",
      "usd": 14899.66,
      "method": "ACH"
     }
    ],
    "transactions_not_shown": 0,
    "links": [
     {
      "from": "0116715-80D41E7A0",
      "to": "0017854-811AF2F80",
      "count": 1,
      "usd": 14899.66
     },
     {
      "from": "0127593-80A3DE9A0",
      "to": "0116715-80D41E7A0",
      "count": 1,
      "usd": 16409.59
     }
    ]
   },
   "note": {
    "headline": "2 payments reviewed for account 0116715-80D41E7A0",
    "statements": [
     {
      "text": "The account received 1 payment from 1 account, worth 16,409.59 US Dollar in total.",
      "transaction_ids": [
       "T1"
      ]
     },
     {
      "text": "The account sent 1 payment to 1 account, worth 14,899.66 US Dollar in total.",
      "transaction_ids": [
       "T2"
      ]
     },
     {
      "text": "The largest payment shown was 16,409.59 US Dollar from 0127593-80A3DE9A0 to 0116715-80D41E7A0 by ACH.",
      "transaction_ids": [
       "T1"
      ]
     }
    ],
    "pattern": "pass_through",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    [],
    []
   ],
   "outcome": {
    "laundering": true,
    "laundering_transactions": [
     "T1",
     "T2"
    ]
   }
  },
  {
   "rank": 26,
   "score": 0.973,
   "evidence": {
    "alert_id": "A0026",
    "account": "026818-8033CA2E0",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Share of payments made by ACH on the alert day",
     "Number of currencies used over three days",
     "Outgoing: largest single payment on the alert day",
     "Share of payments made by ACH over three days",
     "Outgoing: number of payments over three days"
    ],
    "rules_triggered": [],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-08 18:16",
      "from": "0113935-80E4864B0",
      "to": "026818-8033CA2E0",
      "amount_paid": 12944.06,
      "currency_paid": "Euro",
      "amount_received": 12944.06,
      "currency_received": "Euro",
      "usd": 15167.64,
      "method": "ACH"
     },
     {
      "id": "T2",
      "time": "2022-09-10 10:49",
      "from": "026818-8033CA2E0",
      "to": "004503-806E0F510",
      "amount_paid": 14288.97,
      "currency_paid": "US Dollar",
      "amount_received": 14288.97,
      "currency_received": "US Dollar",
      "usd": 14288.97,
      "method": "ACH"
     }
    ],
    "transactions_not_shown": 0,
    "links": [
     {
      "from": "0113935-80E4864B0",
      "to": "026818-8033CA2E0",
      "count": 1,
      "usd": 15167.64
     },
     {
      "from": "026818-8033CA2E0",
      "to": "004503-806E0F510",
      "count": 1,
      "usd": 14288.97
     }
    ]
   },
   "note": {
    "headline": "2 payments reviewed for account 026818-8033CA2E0",
    "statements": [
     {
      "text": "The account received 1 payment from 1 account, worth 15,167.64 US Dollar in total.",
      "transaction_ids": [
       "T1"
      ]
     },
     {
      "text": "The account sent 1 payment to 1 account, worth 14,288.97 US Dollar in total.",
      "transaction_ids": [
       "T2"
      ]
     },
     {
      "text": "The largest payment shown was 12,944.06 Euro from 0113935-80E4864B0 to 026818-8033CA2E0 by ACH.",
      "transaction_ids": [
       "T1"
      ]
     }
    ],
    "pattern": "pass_through",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    [],
    []
   ],
   "outcome": {
    "laundering": true,
    "laundering_transactions": [
     "T1",
     "T2"
    ]
   }
  },
  {
   "rank": 51,
   "score": 0.9434,
   "evidence": {
    "alert_id": "A0051",
    "account": "0225215-8098DA930",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Share of payments made by ACH on the alert day",
     "Number of currencies used over three days",
     "Outgoing: largest single payment on the alert day",
     "Share of payments made by ACH over three days",
     "Incoming: largest single payment over three days"
    ],
    "rules_triggered": [],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-08 10:26",
      "from": "0225215-8098DA930",
      "to": "0125633-8098EF090",
      "amount_paid": 2202.67,
      "currency_paid": "Canadian Dollar",
      "amount_received": 2202.67,
      "currency_received": "Canadian Dollar",
      "usd": 1669.57,
      "method": "ACH"
     },
     {
      "id": "T2",
      "time": "2022-09-08 19:48",
      "from": "007675-8093BA230",
      "to": "0225215-8098DA930",
      "amount_paid": 22304.22,
      "currency_paid": "Canadian Dollar",
      "amount_received": 22304.22,
      "currency_received": "Canadian Dollar",
      "usd": 16906.1,
      "method": "ACH"
     },
     {
      "id": "T3",
      "time": "2022-09-10 15:43",
      "from": "0225215-8098DA930",
      "to": "0210261-803B8BFC0",
      "amount_paid": 37108.72,
      "currency_paid": "Yen",
      "amount_received": 37108.72,
      "currency_received": "Yen",
      "usd": 352.08,
      "method": "ACH"
     },
     {
      "id": "T4",
      "time": "2022-09-10 15:43",
      "from": "0225215-8098DA930",
      "to": "0210261-803B8BFC0",
      "amount_paid": 1781903.4,
      "currency_paid": "Yen",
      "amount_received": 1781903.4,
      "currency_received": "Yen",
      "usd": 16906.1,
      "method": "ACH"
     }
    ],
    "transactions_not_shown": 0,
    "links": [
     {
      "from": "007675-8093BA230",
      "to": "0225215-8098DA930",
      "count": 1,
      "usd": 16906.1
     },
     {
      "from": "0225215-8098DA930",
      "to": "0125633-8098EF090",
      "count": 1,
      "usd": 1669.57
     },
     {
      "from": "0225215-8098DA930",
      "to": "0210261-803B8BFC0",
      "count": 2,
      "usd": 17258.18
     }
    ]
   },
   "note": {
    "headline": "4 payments reviewed for account 0225215-8098DA930",
    "statements": [
     {
      "text": "The account received 1 payment from 1 account, worth 16,906.10 US Dollar in total.",
      "transaction_ids": [
       "T2"
      ]
     },
     {
      "text": "The account sent 3 payments to 2 accounts, worth 18,927.75 US Dollar in total.",
      "transaction_ids": [
       "T1",
       "T3",
       "T4"
      ]
     },
     {
      "text": "The largest payment shown was 22,304.22 Canadian Dollar from 007675-8093BA230 to 0225215-8098DA930 by ACH.",
      "transaction_ids": [
       "T2"
      ]
     }
    ],
    "pattern": "pass_through",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    [],
    []
   ],
   "outcome": {
    "laundering": true,
    "laundering_transactions": [
     "T2",
     "T4"
    ]
   }
  },
  {
   "rank": 76,
   "score": 0.8979,
   "evidence": {
    "alert_id": "A0076",
    "account": "02591-800AEAC00",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Share of payments made by ACH on the alert day",
     "Number of currencies used over three days",
     "Outgoing: largest single payment on the alert day",
     "Number of currencies used on the alert day",
     "Share of payments made by ACH over three days"
    ],
    "rules_triggered": [
     "Money sent to unusually many accounts"
    ],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-08 08:02",
      "from": "02591-800AEAC00",
      "to": "001-8001E6840",
      "amount_paid": 19874.09,
      "currency_paid": "US Dollar",
      "amount_received": 19874.09,
      "currency_received": "US Dollar",
      "usd": 19874.09,
      "method": "ACH"
     },
     {
      "id": "T2",
      "time": "2022-09-08 08:46",
      "from": "02591-800AEAC00",
      "to": "001-8001BA930",
      "amount_paid": 16439.17,
      "currency_paid": "US Dollar",
      "amount_received": 16439.17,
      "currency_received": "US Dollar",
      "usd": 16439.17,
      "method": "ACH"
     },
     {
      "id": "T3",
      "time": "2022-09-08 09:52",
      "from": "02591-800AEAC00",
      "to": "023-80027A2B0",
      "amount_paid": 4428.75,
      "currency_paid": "Euro",
      "amount_received": 4428.75,
      "currency_received": "Euro",
      "usd": 5189.54,
      "method": "ACH"
     },
     {
      "id": "T4",
      "time": "2022-09-08 13:07",
      "from": "023-8005241E0",
      "to": "02591-800AEAC00",
      "amount_paid": 278.1,
      "currency_paid": "Euro",
      "amount_received": 278.1,
      "currency_received": "Euro",
      "usd": 325.87,
      "method": "Cheque"
     },
     {
      "id": "T5",
      "time": "2022-09-08 13:12",
      "from": "023-8005241E0",
      "to": "02591-800AEAC00",
      "amount_paid": 72.52,
      "currency_paid": "Euro",
      "amount_received": 72.52,
      "currency_received": "Euro",
      "usd": 84.98,
      "method": "Cash"
     },
     {
      "id": "T6",
      "time": "2022-09-08 14:41",
      "from": "02591-800AEAC00",
      "to": "00220-8001576B0",
      "amount_paid": 16880.57,
      "currency_paid": "US Dollar",
      "amount_received": 16880.57,
      "currency_received": "US Dollar",
      "usd": 16880.57,
      "method": "ACH"
     },
     {
      "id": "T7",
      "time": "2022-09-08 16:16",
      "from": "02591-800AEAC00",
      "to": "01502-8009FD120",
      "amount_paid": 261675.02,
      "currency_paid": "Euro",
      "amount_received": 261675.02,
      "currency_received": "Euro",
      "usd": 306626.46,
      "method": "ACH"
     },
     {
      "id": "T8",
      "time": "2022-09-08 18:01",
      "from": "02591-800AEAC00",
      "to": "01665-8006A4A30",
      "amount_paid": 172117.87,
      "currency_paid": "US Dollar",
      "amount_received": 172117.87,
      "currency_received": "US Dollar",
      "usd": 172117.87,
      "method": "ACH"
     },
     {
      "id": "T9",
      "time": "2022-09-08 19:17",
      "from": "02591-800AEAC00",
      "to": "020-8002DA960",
      "amount_paid": 1929.85,
      "currency_paid": "Euro",
      "amount_received": 1929.85,
      "currency_received": "Euro",
      "usd": 2261.37,
      "method": "ACH"
     },
     {
      "id": "T10",
      "time": "2022-09-09 02:40",
      "from": "02591-800AEAC00",
      "to": "023344-801A04410",
      "amount_paid": 4474.28,
      "currency_paid": "Euro",
      "amount_received": 4474.28,
      "currency_received": "Euro",
      "usd": 5242.89,
      "method": "Cheque"
     },
     {
      "id": "T11",
      "time": "2022-09-09 02:47",
      "from": "02591-800AEAC00",
      "to": "023344-801A04410",
      "amount_paid": 1894.44,
      "currency_paid": "Euro",
      "amount_received": 1894.44,
      "currency_received": "Euro",
      "usd": 2219.87,
      "method": "Credit Card"
     },
     {
      "id": "T12",
      "time": "2022-09-09 12:39",
      "from": "02591-800AEAC00",
      "to": "00410-8003AA6D0",
      "amount_paid": 306.49,
      "currency_paid": "Euro",
      "amount_received": 306.49,
      "currency_received": "Euro",
      "usd": 359.14,
      "method": "ACH"
     },
     {
      "id": "T13",
      "time": "2022-09-09 14:30",
      "from": "023-8005241E0",
      "to": "02591-800AEAC00",
      "amount_paid": 72.52,
      "currency_paid": "Euro",
      "amount_received": 72.52,
      "currency_received": "Euro",
      "usd": 84.98,
      "method": "Cash"
     },
     {
      "id": "T14",
      "time": "2022-09-09 14:52",
      "from": "023-8005241E0",
      "to": "02591-800AEAC00",
      "amount_paid": 278.1,
      "currency_paid": "Euro",
      "amount_received": 278.1,
      "currency_received": "Euro",
      "usd": 325.87,
      "method": "Cheque"
     },
     {
      "id": "T15",
      "time": "2022-09-09 22:47",
      "from": "02591-800AEAC00",
      "to": "011-8007F79F0",
      "amount_paid": 15362.82,
      "currency_paid": "Euro",
      "amount_received": 15362.82,
      "currency_received": "Euro",
      "usd": 18001.9,
      "method": "ACH"
     },
     {
      "id": "T16",
      "time": "2022-09-10 10:50",
      "from": "02591-800AEAC00",
      "to": "00795-8005A64B0",
      "amount_paid": 6792.95,
      "currency_paid": "US Dollar",
      "amount_received": 6792.95,
      "currency_received": "US Dollar",
      "usd": 6792.95,
      "method": "ACH"
     },
     {
      "id": "T17",
      "time": "2022-09-10 13:46",
      "from": "02591-800AEAC00",
      "to": "00908-8005C1970",
      "amount_paid": 2382.0,
      "currency_paid": "US Dollar",
      "amount_received": 2382.0,
      "currency_received": "US Dollar",
      "usd": 2382.0,
      "method": "ACH"
     },
     {
      "id": "T18",
      "time": "2022-09-10 19:03",
      "from": "023-8005241E0",
      "to": "02591-800AEAC00",
      "amount_paid": 278.1,
      "currency_paid": "Euro",
      "amount_received": 278.1,
      "currency_received": "Euro",
      "usd": 325.87,
      "method": "Cheque"
     },
     {
      "id": "T19",
      "time": "2022-09-10 19:21",
      "from": "023-8005241E0",
      "to": "02591-800AEAC00",
      "amount_paid": 72.52,
      "currency_paid": "Euro",
      "amount_received": 72.52,
      "currency_received": "Euro",
      "usd": 84.98,
      "method": "Cash"
     }
    ],
    "transactions_not_shown": 0,
    "links": [
     {
      "from": "023-8005241E0",
      "to": "02591-800AEAC00",
      "count": 6,
      "usd": 1232.55
     },
     {
      "from": "02591-800AEAC00",
      "to": "001-8001BA930",
      "count": 1,
      "usd": 16439.17
     },
     {
      "from": "02591-800AEAC00",
      "to": "001-8001E6840",
      "count": 1,
      "usd": 19874.09
     },
     {
      "from": "02591-800AEAC00",
      "to": "00220-8001576B0",
      "count": 1,
      "usd": 16880.57
     },
     {
      "from": "02591-800AEAC00",
      "to": "00410-8003AA6D0",
      "count": 1,
      "usd": 359.14
     },
     {
      "from": "02591-800AEAC00",
      "to": "00795-8005A64B0",
      "count": 1,
      "usd": 6792.95
     },
     {
      "from": "02591-800AEAC00",
      "to": "00908-8005C1970",
      "count": 1,
      "usd": 2382.0
     },
     {
      "from": "02591-800AEAC00",
      "to": "011-8007F79F0",
      "count": 1,
      "usd": 18001.9
     },
     {
      "from": "02591-800AEAC00",
      "to": "01502-8009FD120",
      "count": 1,
      "usd": 306626.46
     },
     {
      "from": "02591-800AEAC00",
      "to": "01665-8006A4A30",
      "count": 1,
      "usd": 172117.87
     },
     {
      "from": "02591-800AEAC00",
      "to": "020-8002DA960",
      "count": 1,
      "usd": 2261.37
     },
     {
      "from": "02591-800AEAC00",
      "to": "023-80027A2B0",
      "count": 1,
      "usd": 5189.54
     },
     {
      "from": "02591-800AEAC00",
      "to": "023344-801A04410",
      "count": 2,
      "usd": 7462.76
     }
    ]
   },
   "note": {
    "headline": "19 payments reviewed for account 02591-800AEAC00",
    "statements": [
     {
      "text": "The account received 6 payments from 1 account, worth 1,232.55 US Dollar in total.",
      "transaction_ids": [
       "T4",
       "T5",
       "T13",
       "T14",
       "T18",
       "T19"
      ]
     },
     {
      "text": "The account sent 13 payments to 12 accounts, worth 574,387.82 US Dollar in total.",
      "transaction_ids": [
       "T1",
       "T2",
       "T3",
       "T6",
       "T7",
       "T8",
       "T9",
       "T10",
       "T11",
       "T12",
       "T15",
       "T16",
       "T17"
      ]
     },
     {
      "text": "The largest payment shown was 261,675.02 Euro from 02591-800AEAC00 to 01502-8009FD120 by ACH.",
      "transaction_ids": [
       "T7"
      ]
     }
    ],
    "pattern": "distribution",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    [],
    []
   ],
   "outcome": {
    "laundering": true,
    "laundering_transactions": [
     "T1",
     "T2",
     "T3",
     "T6",
     "T7",
     "T8",
     "T9",
     "T12",
     "T15",
     "T16",
     "T17"
    ]
   }
  },
  {
   "rank": 101,
   "score": 0.8458,
   "evidence": {
    "alert_id": "A0101",
    "account": "0111443-807A67850",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Share of payments made by ACH on the alert day",
     "Number of currencies used over three days",
     "Outgoing: number of payments over three days",
     "Share of payments made by ACH over three days",
     "Outgoing: largest single payment on the alert day"
    ],
    "rules_triggered": [],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-09 11:49",
      "from": "0015040-8111CA220",
      "to": "0111443-807A67850",
      "amount_paid": 3169.08,
      "currency_paid": "US Dollar",
      "amount_received": 3169.08,
      "currency_received": "US Dollar",
      "usd": 3169.08,
      "method": "ACH"
     },
     {
      "id": "T2",
      "time": "2022-09-10 15:49",
      "from": "0111443-807A67850",
      "to": "0010-80CCC1960",
      "amount_paid": 15060.01,
      "currency_paid": "Brazil Real",
      "amount_received": 15060.01,
      "currency_received": "Brazil Real",
      "usd": 2667.14,
      "method": "ACH"
     }
    ],
    "transactions_not_shown": 0,
    "links": [
     {
      "from": "0015040-8111CA220",
      "to": "0111443-807A67850",
      "count": 1,
      "usd": 3169.08
     },
     {
      "from": "0111443-807A67850",
      "to": "0010-80CCC1960",
      "count": 1,
      "usd": 2667.14
     }
    ]
   },
   "note": {
    "headline": "2 payments reviewed for account 0111443-807A67850",
    "statements": [
     {
      "text": "The account received 1 payment from 1 account, worth 3,169.08 US Dollar in total.",
      "transaction_ids": [
       "T1"
      ]
     },
     {
      "text": "The account sent 1 payment to 1 account, worth 2,667.14 US Dollar in total.",
      "transaction_ids": [
       "T2"
      ]
     },
     {
      "text": "The largest payment shown was 3,169.08 US Dollar from 0015040-8111CA220 to 0111443-807A67850 by ACH.",
      "transaction_ids": [
       "T1"
      ]
     }
    ],
    "pattern": "pass_through",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    [],
    []
   ],
   "outcome": {
    "laundering": true,
    "laundering_transactions": [
     "T1",
     "T2"
    ]
   }
  },
  {
   "rank": 126,
   "score": 0.771,
   "evidence": {
    "alert_id": "A0126",
    "account": "0019888-8079DDC30",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Share of payments made by ACH on the alert day",
     "Incoming: largest single payment on the alert day",
     "Incoming: number of counterparties on the alert day",
     "Share of payments made by cheque on the alert day",
     "Incoming: number of counterparties over three days"
    ],
    "rules_triggered": [
     "Money received from unusually many accounts"
    ],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-08 19:02",
      "from": "028-8061CCEA0",
      "to": "0019888-8079DDC30",
      "amount_paid": 13104.96,
      "currency_paid": "US Dollar",
      "amount_received": 13104.96,
      "currency_received": "US Dollar",
      "usd": 13104.96,
      "method": "ACH"
     },
     {
      "id": "T2",
      "time": "2022-09-09 10:12",
      "from": "0030974-811E71060",
      "to": "0019888-8079DDC30",
      "amount_paid": 18923.3,
      "currency_paid": "US Dollar",
      "amount_received": 18923.3,
      "currency_received": "US Dollar",
      "usd": 18923.3,
      "method": "ACH"
     },
     {
      "id": "T3",
      "time": "2022-09-09 10:49",
      "from": "024482-801FD9E70",
      "to": "0019888-8079DDC30",
      "amount_paid": 14539.47,
      "currency_paid": "US Dollar",
      "amount_received": 14539.47,
      "currency_received": "US Dollar",
      "usd": 14539.47,
      "method": "ACH"
     },
     {
      "id": "T4",
      "time": "2022-09-10 07:32",
      "from": "019925-803B70100",
      "to": "0019888-8079DDC30",
      "amount_paid": 7287.29,
      "currency_paid": "US Dollar",
      "amount_received": 7287.29,
      "currency_received": "US Dollar",
      "usd": 7287.29,
      "method": "ACH"
     },
     {
      "id": "T5",
      "time": "2022-09-10 08:51",
      "from": "012381-80D051180",
      "to": "0019888-8079DDC30",
      "amount_paid": 11729.11,
      "currency_paid": "US Dollar",
      "amount_received": 11729.11,
      "currency_received": "US Dollar",
      "usd": 11729.11,
      "method": "ACH"
     },
     {
      "id": "T6",
      "time": "2022-09-10 12:21",
      "from": "0118-811BCF2E0",
      "to": "0019888-8079DDC30",
      "amount_paid": 6889.99,
      "currency_paid": "US Dollar",
      "amount_received": 6889.99,
      "currency_received": "US Dollar",
      "usd": 6889.99,
      "method": "ACH"
     },
     {
      "id": "T7",
      "time": "2022-09-10 16:15",
      "from": "0116-80E446440",
      "to": "0019888-8079DDC30",
      "amount_paid": 2093.55,
      "currency_paid": "US Dollar",
      "amount_received": 2093.55,
      "currency_received": "US Dollar",
      "usd": 2093.55,
      "method": "ACH"
     }
    ],
    "transactions_not_shown": 0,
    "links": [
     {
      "from": "0030974-811E71060",
      "to": "0019888-8079DDC30",
      "count": 1,
      "usd": 18923.3
     },
     {
      "from": "0116-80E446440",
      "to": "0019888-8079DDC30",
      "count": 1,
      "usd": 2093.55
     },
     {
      "from": "0118-811BCF2E0",
      "to": "0019888-8079DDC30",
      "count": 1,
      "usd": 6889.99
     },
     {
      "from": "012381-80D051180",
      "to": "0019888-8079DDC30",
      "count": 1,
      "usd": 11729.11
     },
     {
      "from": "019925-803B70100",
      "to": "0019888-8079DDC30",
      "count": 1,
      "usd": 7287.29
     },
     {
      "from": "024482-801FD9E70",
      "to": "0019888-8079DDC30",
      "count": 1,
      "usd": 14539.47
     },
     {
      "from": "028-8061CCEA0",
      "to": "0019888-8079DDC30",
      "count": 1,
      "usd": 13104.96
     }
    ]
   },
   "note": {
    "headline": "7 payments reviewed for account 0019888-8079DDC30",
    "statements": [
     {
      "text": "The account received 7 payments from 7 accounts, worth 74,567.67 US Dollar in total.",
      "transaction_ids": [
       "T1",
       "T2",
       "T3",
       "T4",
       "T5",
       "T6",
       "T7"
      ]
     },
     {
      "text": "The largest payment shown was 18,923.30 US Dollar from 0030974-811E71060 to 0019888-8079DDC30 by ACH.",
      "transaction_ids": [
       "T2"
      ]
     }
    ],
    "pattern": "collection",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    []
   ],
   "outcome": {
    "laundering": true,
    "laundering_transactions": [
     "T1",
     "T2",
     "T3",
     "T4",
     "T5",
     "T6",
     "T7"
    ]
   }
  },
  {
   "rank": 151,
   "score": 0.6979,
   "evidence": {
    "alert_id": "A0151",
    "account": "019925-803B70100",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Share of payments made by ACH on the alert day",
     "Number of currencies used over three days",
     "Outgoing: largest single payment on the alert day",
     "Share of payments made by ACH over three days",
     "Share of payments made by cheque on the alert day"
    ],
    "rules_triggered": [],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-08 19:52",
      "from": "019925-803B70100",
      "to": "0010060-804136820",
      "amount_paid": 101151.08,
      "currency_paid": "Yen",
      "amount_received": 101151.08,
      "currency_received": "Yen",
      "usd": 959.69,
      "method": "Cheque"
     },
     {
      "id": "T2",
      "time": "2022-09-08 22:07",
      "from": "009665-803AF54D0",
      "to": "019925-803B70100",
      "amount_paid": 77412.3,
      "currency_paid": "Yen",
      "amount_received": 77412.3,
      "currency_received": "Yen",
      "usd": 734.46,
      "method": "Credit Card"
     },
     {
      "id": "T3",
      "time": "2022-09-08 22:17",
      "from": "009665-803AF54D0",
      "to": "019925-803B70100",
      "amount_paid": 198504.68,
      "currency_paid": "Yen",
      "amount_received": 198504.68,
      "currency_received": "Yen",
      "usd": 1883.35,
      "method": "Cheque"
     },
     {
      "id": "T4",
      "time": "2022-09-09 02:33",
      "from": "009665-803AF54D0",
      "to": "019925-803B70100",
      "amount_paid": 77412.3,
      "currency_paid": "Yen",
      "amount_received": 77412.3,
      "currency_received": "Yen",
      "usd": 734.46,
      "method": "Credit Card"
     },
     {
      "id": "T5",
      "time": "2022-09-09 02:50",
      "from": "009665-803AF54D0",
      "to": "019925-803B70100",
      "amount_paid": 198504.68,
      "currency_paid": "Yen",
      "amount_received": 198504.68,
      "currency_received": "Yen",
      "usd": 1883.35,
      "method": "Cheque"
     },
     {
      "id": "T6",
      "time": "2022-09-09 06:51",
      "from": "019925-803B70100",
      "to": "0010060-804136820",
      "amount_paid": 101151.08,
      "currency_paid": "Yen",
      "amount_received": 101151.08,
      "currency_received": "Yen",
      "usd": 959.69,
      "method": "Cheque"
     },
     {
      "id": "T7",
      "time": "2022-09-10 07:32",
      "from": "019925-803B70100",
      "to": "0019888-8079DDC30",
      "amount_paid": 7287.29,
      "currency_paid": "US Dollar",
      "amount_received": 7287.29,
      "currency_received": "US Dollar",
      "usd": 7287.29,
      "method": "ACH"
     }
    ],
    "transactions_not_shown": 0,
    "links": [
     {
      "from": "009665-803AF54D0",
      "to": "019925-803B70100",
      "count": 4,
      "usd": 5235.62
     },
     {
      "from": "019925-803B70100",
      "to": "0010060-804136820",
      "count": 2,
      "usd": 1919.38
     },
     {
      "from": "019925-803B70100",
      "to": "0019888-8079DDC30",
      "count": 1,
      "usd": 7287.29
     }
    ]
   },
   "note": {
    "headline": "7 payments reviewed for account 019925-803B70100",
    "statements": [
     {
      "text": "The account received 4 payments from 1 account, worth 5,235.62 US Dollar in total.",
      "transaction_ids": [
       "T2",
       "T3",
       "T4",
       "T5"
      ]
     },
     {
      "text": "The account sent 3 payments to 2 accounts, worth 9,206.67 US Dollar in total.",
      "transaction_ids": [
       "T1",
       "T6",
       "T7"
      ]
     },
     {
      "text": "The largest payment shown was 7,287.29 US Dollar from 019925-803B70100 to 0019888-8079DDC30 by ACH.",
      "transaction_ids": [
       "T7"
      ]
     }
    ],
    "pattern": "pass_through",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    [],
    []
   ],
   "outcome": {
    "laundering": true,
    "laundering_transactions": [
     "T7"
    ]
   }
  },
  {
   "rank": 176,
   "score": 0.6305,
   "evidence": {
    "alert_id": "A0176",
    "account": "01467-800E4EEB0",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Share of payments made by ACH on the alert day",
     "Number of currencies used over three days",
     "Outgoing: largest single payment on the alert day",
     "Counterparties it both pays and is paid by",
     "Share of payments made by cheque on the alert day"
    ],
    "rules_triggered": [],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-08 13:22",
      "from": "01467-800E4EEB0",
      "to": "001299-80203B990",
      "amount_paid": 49472.71,
      "currency_paid": "Euro",
      "amount_received": 49472.71,
      "currency_received": "Euro",
      "usd": 57971.3,
      "method": "Cheque"
     },
     {
      "id": "T2",
      "time": "2022-09-08 20:32",
      "from": "001412-800E4EF00",
      "to": "01467-800E4EEB0",
      "amount_paid": 4110.4,
      "currency_paid": "US Dollar",
      "amount_received": 4110.4,
      "currency_received": "US Dollar",
      "usd": 4110.4,
      "method": "ACH"
     },
     {
      "id": "T3",
      "time": "2022-09-08 20:38",
      "from": "01665-800E4EFA0",
      "to": "01467-800E4EEB0",
      "amount_paid": 1754.86,
      "currency_paid": "US Dollar",
      "amount_received": 1754.86,
      "currency_received": "US Dollar",
      "usd": 1754.86,
      "method": "ACH"
     },
     {
      "id": "T4",
      "time": "2022-09-08 20:39",
      "from": "021174-800E4ED70",
      "to": "01467-800E4EEB0",
      "amount_paid": 688.62,
      "currency_paid": "US Dollar",
      "amount_received": 688.62,
      "currency_received": "US Dollar",
      "usd": 688.62,
      "method": "ACH"
     },
     {
      "id": "T5",
      "time": "2022-09-08 20:50",
      "from": "00513-800E4EF50",
      "to": "01467-800E4EEB0",
      "amount_paid": 3749.39,
      "currency_paid": "US Dollar",
      "amount_received": 3749.39,
      "currency_received": "US Dollar",
      "usd": 3749.39,
      "method": "ACH"
     },
     {
      "id": "T6",
      "time": "2022-09-09 12:00",
      "from": "01467-800E4EEB0",
      "to": "016031-811AB2060",
      "amount_paid": 908.73,
      "currency_paid": "US Dollar",
      "amount_received": 908.73,
      "currency_received": "US Dollar",
      "usd": 908.73,
      "method": "Cheque"
     },
     {
      "id": "T7",
      "time": "2022-09-09 12:04",
      "from": "01467-800E4EEB0",
      "to": "016031-811AB2060",
      "amount_paid": 1653.82,
      "currency_paid": "US Dollar",
      "amount_received": 1653.82,
      "currency_received": "US Dollar",
      "usd": 1653.82,
      "method": "Credit Card"
     },
     {
      "id": "T8",
      "time": "2022-09-09 13:36",
      "from": "01467-800E4EEB0",
      "to": "001299-80203B990",
      "amount_paid": 49472.71,
      "currency_paid": "Euro",
      "amount_received": 49472.71,
      "currency_received": "Euro",
      "usd": 57971.3,
      "method": "Cheque"
     },
     {
      "id": "T9",
      "time": "2022-09-10 00:24",
      "from": "01467-800E4EEB0",
      "to": "021174-800E4ED70",
      "amount_paid": 6717.72,
      "currency_paid": "US Dollar",
      "amount_received": 6717.72,
      "currency_received": "US Dollar",
      "usd": 6717.72,
      "method": "ACH"
     }
    ],
    "transactions_not_shown": 0,
    "links": [
     {
      "from": "001412-800E4EF00",
      "to": "01467-800E4EEB0",
      "count": 1,
      "usd": 4110.4
     },
     {
      "from": "00513-800E4EF50",
      "to": "01467-800E4EEB0",
      "count": 1,
      "usd": 3749.39
     },
     {
      "from": "00513-800E4EF50",
      "to": "021174-800E4ED70",
      "count": 1,
      "usd": 1492.58
     },
     {
      "from": "01467-800E4EEB0",
      "to": "001299-80203B990",
      "count": 2,
      "usd": 115942.61
     },
     {
      "from": "01467-800E4EEB0",
      "to": "016031-811AB2060",
      "count": 2,
      "usd": 2562.55
     },
     {
      "from": "01467-800E4EEB0",
      "to": "021174-800E4ED70",
      "count": 1,
      "usd": 6717.72
     },
     {
      "from": "01665-800E4EFA0",
      "to": "01467-800E4EEB0",
      "count": 1,
      "usd": 1754.86
     },
     {
      "from": "01665-800E4EFA0",
      "to": "021174-800E4ED70",
      "count": 1,
      "usd": 26155.41
     },
     {
      "from": "021174-800E4ED70",
      "to": "01467-800E4EEB0",
      "count": 1,
      "usd": 688.62
     }
    ]
   },
   "note": {
    "headline": "9 payments reviewed for account 01467-800E4EEB0",
    "statements": [
     {
      "text": "The account received 4 payments from 4 accounts, worth 10,303.27 US Dollar in total.",
      "transaction_ids": [
       "T2",
       "T3",
       "T4",
       "T5"
      ]
     },
     {
      "text": "The account sent 5 payments to 3 accounts, worth 125,222.87 US Dollar in total.",
      "transaction_ids": [
       "T1",
       "T6",
       "T7",
       "T8",
       "T9"
      ]
     },
     {
      "text": "The largest payment shown was 49,472.71 Euro from 01467-800E4EEB0 to 001299-80203B990 by Cheque.",
      "transaction_ids": [
       "T1"
      ]
     }
    ],
    "pattern": "pass_through",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    [],
    []
   ],
   "outcome": {
    "laundering": false,
    "laundering_transactions": []
   }
  },
  {
   "rank": 201,
   "score": 0.5868,
   "evidence": {
    "alert_id": "A0201",
    "account": "070-1004287C8",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Outgoing: number of counterparties on the alert day",
     "Outgoing: number of counterparties over three days",
     "Outgoing: number of counterparty banks on the alert day",
     "How much payment amounts vary on the alert day",
     "Share of payments made by ACH over three days"
    ],
    "rules_triggered": [
     "Unusually large total value in one day",
     "Money received from unusually many accounts",
     "Money sent to unusually many accounts",
     "Repeated payments just under 10,000 US dollars"
    ],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-10 00:18",
      "from": "070-1004287C8",
      "to": "0118190-806DCB100",
      "amount_paid": 31681962.52,
      "currency_paid": "Ruble",
      "amount_received": 31681962.52,
      "currency_received": "Ruble",
      "usd": 407202.23,
      "method": "Cash"
     },
     {
      "id": "T2",
      "time": "2022-09-10 00:21",
      "from": "070-1004287C8",
      "to": "0118190-806DCB100",
      "amount_paid": 34241653.32,
      "currency_paid": "Ruble",
      "amount_received": 34241653.32,
      "currency_received": "Ruble",
      "usd": 440101.45,
      "method": "Cheque"
     },
     {
      "id": "T3",
      "time": "2022-09-10 01:42",
      "from": "070-1004287C8",
      "to": "028-8064BF090",
      "amount_paid": 185474196.23,
      "currency_paid": "Ruble",
      "amount_received": 185474196.23,
      "currency_received": "Ruble",
      "usd": 2383864.53,
      "method": "Cheque"
     },
     {
      "id": "T4",
      "time": "2022-09-10 03:03",
      "from": "070-1004287C8",
      "to": "0016649-806BEAD70",
      "amount_paid": 43774219.18,
      "currency_paid": "Ruble",
      "amount_received": 43774219.18,
      "currency_received": "Ruble",
      "usd": 562621.71,
      "method": "Cheque"
     },
     {
      "id": "T5",
      "time": "2022-09-10 03:19",
      "from": "070-1004287C8",
      "to": "0016787-806389C30",
      "amount_paid": 48638969.56,
      "currency_paid": "Ruble",
      "amount_received": 48638969.56,
      "currency_received": "Ruble",
      "usd": 625147.42,
      "method": "Cash"
     },
     {
      "id": "T6",
      "time": "2022-09-10 05:03",
      "from": "070-1004287C8",
      "to": "0116425-80610A560",
      "amount_paid": 132523072.38,
      "currency_paid": "Ruble",
      "amount_received": 132523072.38,
      "currency_received": "Ruble",
      "usd": 1703293.82,
      "method": "Cheque"
     },
     {
      "id": "T7",
      "time": "2022-09-10 05:20",
      "from": "070-1004287C8",
      "to": "0218502-806DDCDE0",
      "amount_paid": 27194505.57,
      "currency_paid": "Ruble",
      "amount_received": 27194505.57,
      "currency_received": "Ruble",
      "usd": 349525.8,
      "method": "Cash"
     },
     {
      "id": "T8",
      "time": "2022-09-10 05:28",
      "from": "070-1004287C8",
      "to": "0218502-806DDCDE0",
      "amount_paid": 154192468.25,
      "currency_paid": "Ruble",
      "amount_received": 154192468.25,
      "currency_received": "Ruble",
      "usd": 1981806.44,
      "method": "Cheque"
     },
     {
      "id": "T9",
      "time": "2022-09-10 06:26",
      "from": "070-1004287C8",
      "to": "0017120-806D7FEB0",
      "amount_paid": 83130975.44,
      "currency_paid": "Ruble",
      "amount_received": 83130975.44,
      "currency_received": "Ruble",
      "usd": 1068466.6,
      "method": "Cash"
     },
     {
      "id": "T10",
      "time": "2022-09-10 06:37",
      "from": "070-1004287C8",
      "to": "0217096-8064D1D60",
      "amount_paid": 32741093.41,
      "currency_paid": "Ruble",
      "amount_received": 32741093.41,
      "currency_received": "Ruble",
      "usd": 420815.04,
      "method": "Cash"
     },
     {
      "id": "T11",
      "time": "2022-09-10 06:45",
      "from": "070-1004287C8",
      "to": "0217096-8064D1D60",
      "amount_paid": 74697025.44,
      "currency_paid": "Ruble",
      "amount_received": 74697025.44,
      "currency_received": "Ruble",
      "usd": 960066.65,
      "method": "Cheque"
     },
     {
      "id": "T12",
      "time": "2022-09-10 07:00",
      "from": "070-1004287C8",
      "to": "0016787-80660AE20",
      "amount_paid": 158310940.2,
      "currency_paid": "Ruble",
      "amount_received": 158310940.2,
      "currency_received": "Ruble",
      "usd": 2034740.38,
      "method": "Cheque"
     },
     {
      "id": "T13",
      "time": "2022-09-10 07:13",
      "from": "070-1004287C8",
      "to": "0116781-807146FB0",
      "amount_paid": 32167294.42,
      "currency_paid": "Ruble",
      "amount_received": 32167294.42,
      "currency_received": "Ruble",
      "usd": 413440.11,
      "method": "Cash"
     },
     {
      "id": "T14",
      "time": "2022-09-10 07:22",
      "from": "070-1004287C8",
      "to": "0116781-807146FB0",
      "amount_paid": 143208046.86,
      "currency_paid": "Ruble",
      "amount_received": 143208046.86,
      "currency_received": "Ruble",
      "usd": 1840625.76,
      "method": "Cheque"
     },
     {
      "id": "T15",
      "time": "2022-09-10 07:24",
      "from": "070-1004287C8",
      "to": "0016787-80660AE20",
      "amount_paid": 50759658.44,
      "currency_paid": "Ruble",
      "amount_received": 50759658.44,
      "currency_received": "Ruble",
      "usd": 652404.23,
      "method": "Cash"
     },
     {
      "id": "T16",
      "time": "2022-09-10 09:20",
      "from": "070-1004287C8",
      "to": "0017491-806E38D50",
      "amount_paid": 209555409.23,
      "currency_paid": "Ruble",
      "amount_received": 209555409.23,
      "currency_received": "Ruble",
      "usd": 2693375.78,
      "method": "Cheque"
     },
     {
      "id": "T17",
      "time": "2022-09-10 10:31",
      "from": "070-1004287C8",
      "to": "0016792-80628F6F0",
      "amount_paid": 157498877.46,
      "currency_paid": "Ruble",
      "amount_received": 157498877.46,
      "currency_received": "Ruble",
      "usd": 2024303.09,
      "method": "Cheque"
     },
     {
      "id": "T18",
      "time": "2022-09-10 10:52",
      "from": "070-1004287C8",
      "to": "0016792-80628F6F0",
      "amount_paid": 52686308.62,
      "currency_paid": "Ruble",
      "amount_received": 52686308.62,
      "currency_received": "Ruble",
      "usd": 677167.09,
      "method": "Cash"
     },
     {
      "id": "T19",
      "time": "2022-09-10 15:50",
      "from": "070-1004287C8",
      "to": "0219562-8074939B0",
      "amount_paid": 161342673.19,
      "currency_paid": "Ruble",
      "amount_received": 161342673.19,
      "currency_received": "Ruble",
      "usd": 2073706.66,
      "method": "Cash"
     },
     {
      "id": "T20",
      "time": "2022-09-10 15:59",
      "from": "070-1004287C8",
      "to": "0219562-8074939B0",
      "amount_paid": 45566091.96,
      "currency_paid": "Ruble",
      "amount_received": 45566091.96,
      "currency_received": "Ruble",
      "usd": 585652.31,
      "method": "Cheque"
     },
     {
      "id": "T21",
      "time": "2022-09-10 17:24",
      "from": "070-1004287C8",
      "to": "0017120-80639FBF0",
      "amount_paid": 39552729.7,
      "currency_paid": "Ruble",
      "amount_received": 39552729.7,
      "currency_received": "Ruble",
      "usd": 508363.7,
      "method": "Cheque"
     },
     {
      "id": "T22",
      "time": "2022-09-10 17:25",
      "from": "070-1004287C8",
      "to": "0017120-80639FBF0",
      "amount_paid": 42764354.97,
      "currency_paid": "Ruble",
      "amount_received": 42764354.97,
      "currency_received": "Ruble",
      "usd": 549642.11,
      "method": "Cash"
     },
     {
      "id": "T23",
      "time": "2022-09-10 17:51",
      "from": "070-1004287C8",
      "to": "0219557-8071D51B0",
      "amount_paid": 87179511.05,
      "currency_paid": "Ruble",
      "amount_received": 87179511.05,
      "currency_received": "Ruble",
      "usd": 1120501.66,
      "method": "Cheque"
     },
     {
      "id": "T24",
      "time": "2022-09-10 18:03",
      "from": "070-1004287C8",
      "to": "0218502-807420270",
      "amount_paid": 51486835.76,
      "currency_paid": "Ruble",
      "amount_received": 51486835.76,
      "currency_received": "Ruble",
      "usd": 661750.5,
      "method": "Cheque"
     },
     {
      "id": "T25",
      "time": "2022-09-10 19:05",
      "from": "070-1004287C8",
      "to": "0117304-8074FCB70",
      "amount_paid": 56519160.78,
      "currency_paid": "Ruble",
      "amount_received": 56519160.78,
      "currency_received": "Ruble",
      "usd": 726430.01,
      "method": "Cheque"
     },
     {
      "id": "T26",
      "time": "2022-09-10 19:08",
      "from": "070-1004287C8",
      "to": "0117304-8074FCB70",
      "amount_paid": 32625446.27,
      "currency_paid": "Ruble",
      "amount_received": 32625446.27,
      "currency_received": "Ruble",
      "usd": 419328.65,
      "method": "Cash"
     },
     {
      "id": "T27",
      "time": "2022-09-10 20:03",
      "from": "070-1004287C8",
      "to": "004-8072B1F20",
      "amount_paid": 64064089.86,
      "currency_paid": "Ruble",
      "amount_received": 64064089.86,
      "currency_received": "Ruble",
      "usd": 823403.55,
      "method": "Cheque"
     },
     {
      "id": "T28",
      "time": "2022-09-10 20:25",
      "from": "070-1004287C8",
      "to": "004-8072B1F20",
      "amount_paid": 85978793.31,
      "currency_paid": "Ruble",
      "amount_received": 85978793.31,
      "currency_received": "Ruble",
      "usd": 1105069.06,
      "method": "Cash"
     },
     {
      "id": "T29",
      "time": "2022-09-10 21:03",
      "from": "070-1004287C8",
      "to": "0217496-8071CD0F0",
      "amount_paid": 175564895.89,
      "currency_paid": "Ruble",
      "amount_received": 175564895.89,
      "currency_received": "Ruble",
      "usd": 2256502.18,
      "method": "Cheque"
     },
     {
      "id": "T30",
      "time": "2022-09-10 21:19",
      "from": "070-1004287C8",
      "to": "0217496-8071CD0F0",
      "amount_paid": 323883664.42,
      "currency_paid": "Ruble",
      "amount_received": 323883664.42,
      "currency_received": "Ruble",
      "usd": 4162815.08,
      "method": "Cash"
     }
    ],
    "transactions_not_shown": 4094,
    "links": [
     {
      "from": "070-1004287C8",
      "to": "0016649-806BEAD70",
      "count": 3,
      "usd": 1687865.12
     },
     {
      "from": "070-1004287C8",
      "to": "0016787-806389C30",
      "count": 6,
      "usd": 2552076.0
     },
     {
      "from": "070-1004287C8",
      "to": "0016787-80660AE20",
      "count": 6,
      "usd": 8061433.81
     },
     {
      "from": "070-1004287C8",
      "to": "0016792-80628F6F0",
      "count": 6,
      "usd": 8104410.55
     },
     {
      "from": "070-1004287C8",
      "to": "0017120-80639FBF0",
      "count": 9,
      "usd": 3218303.31
     },
     {
      "from": "070-1004287C8",
      "to": "0017120-806D7FEB0",
      "count": 9,
      "usd": 3635550.64
     },
     {
      "from": "070-1004287C8",
      "to": "0017491-806E38D50",
      "count": 3,
      "usd": 8080127.34
     },
     {
      "from": "070-1004287C8",
      "to": "004-8072B1F20",
      "count": 6,
      "usd": 5785417.84
     },
     {
      "from": "070-1004287C8",
      "to": "0116425-80610A560",
      "count": 6,
      "usd": 5337209.94
     },
     {
      "from": "070-1004287C8",
      "to": "0116781-807146FB0",
      "count": 9,
      "usd": 6842679.34
     },
     {
      "from": "070-1004287C8",
      "to": "0117304-8074FCB70",
      "count": 9,
      "usd": 3498983.74
     },
     {
      "from": "070-1004287C8",
      "to": "0118190-806DCB100",
      "count": 9,
      "usd": 2588247.24
     },
     {
      "from": "070-1004287C8",
      "to": "0217096-8064D1D60",
      "count": 9,
      "usd": 4174160.61
     },
     {
      "from": "070-1004287C8",
      "to": "0217496-8071CD0F0",
      "count": 6,
      "usd": 19257951.79
     },
     {
      "from": "070-1004287C8",
      "to": "0218502-806DDCDE0",
      "count": 6,
      "usd": 6993996.73
     },
     {
      "from": "070-1004287C8",
      "to": "0218502-807420270",
      "count": 6,
      "usd": 2371606.47
     },
     {
      "from": "070-1004287C8",
      "to": "0219557-8071D51B0",
      "count": 9,
      "usd": 3867728.27
     },
     {
      "from": "070-1004287C8",
      "to": "0219562-8074939B0",
      "count": 9,
      "usd": 8034909.66
     },
     {
      "from": "070-1004287C8",
      "to": "028-8064BF090",
      "count": 3,
      "usd": 7151593.6
     }
    ]
   },
   "note": {
    "headline": "30 payments reviewed for account 070-1004287C8",
    "statements": [
     {
      "text": "Among the payments shown, the account sent 30 payments to 19 accounts, worth 36,232,133.60 US Dollar in total.",
      "transaction_ids": [
       "T1",
       "T2",
       "T3",
       "T4",
       "T5",
       "T6",
       "T7",
       "T8",
       "T9",
       "T10",
       "T11",
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T17",
       "T18",
       "T19",
       "T20",
       "T21",
       "T22",
       "T23",
       "T24",
       "T25",
       "T26",
       "T27",
       "T28",
       "T29",
       "T30"
      ]
     },
     {
      "text": "The largest payment shown was 323,883,664.42 Ruble from 070-1004287C8 to 0217496-8071CD0F0 by Cash.",
      "transaction_ids": [
       "T30"
      ]
     }
    ],
    "pattern": "distribution",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    []
   ],
   "outcome": {
    "laundering": false,
    "laundering_transactions": []
   }
  },
  {
   "rank": 226,
   "score": 0.5206,
   "evidence": {
    "alert_id": "A0226",
    "account": "0117-80F095900",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Share of payments made by ACH on the alert day",
     "Share of payments made by ACH over three days",
     "Incoming: largest single payment on the alert day",
     "Share of payments made by cheque on the alert day",
     "Incoming: number of counterparties on the alert day"
    ],
    "rules_triggered": [],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-08 03:24",
      "from": "0117-80F095900",
      "to": "0240229-80F68B9B0",
      "amount_paid": 585.12,
      "currency_paid": "Swiss Franc",
      "amount_received": 585.12,
      "currency_received": "Swiss Franc",
      "usd": 639.48,
      "method": "Credit Card"
     },
     {
      "id": "T2",
      "time": "2022-09-08 03:29",
      "from": "0117-80F095900",
      "to": "0240229-80F68B9B0",
      "amount_paid": 270.65,
      "currency_paid": "Swiss Franc",
      "amount_received": 270.65,
      "currency_received": "Swiss Franc",
      "usd": 295.79,
      "method": "Cheque"
     },
     {
      "id": "T3",
      "time": "2022-09-08 14:47",
      "from": "0118-80E7DFA20",
      "to": "0117-80F095900",
      "amount_paid": 452.26,
      "currency_paid": "Swiss Franc",
      "amount_received": 452.26,
      "currency_received": "Swiss Franc",
      "usd": 494.27,
      "method": "Credit Card"
     },
     {
      "id": "T4",
      "time": "2022-09-08 14:53",
      "from": "0118-80E7DFA20",
      "to": "0117-80F095900",
      "amount_paid": 138.73,
      "currency_paid": "Swiss Franc",
      "amount_received": 138.73,
      "currency_received": "Swiss Franc",
      "usd": 151.62,
      "method": "Cheque"
     },
     {
      "id": "T5",
      "time": "2022-09-09 01:58",
      "from": "0341115-80F095780",
      "to": "0117-80F095900",
      "amount_paid": 86.91,
      "currency_paid": "Swiss Franc",
      "amount_received": 86.91,
      "currency_received": "Swiss Franc",
      "usd": 94.98,
      "method": "Cheque"
     },
     {
      "id": "T6",
      "time": "2022-09-09 02:02",
      "from": "0118-80E7DFA20",
      "to": "0117-80F095900",
      "amount_paid": 452.26,
      "currency_paid": "Swiss Franc",
      "amount_received": 452.26,
      "currency_received": "Swiss Franc",
      "usd": 494.27,
      "method": "Credit Card"
     },
     {
      "id": "T7",
      "time": "2022-09-09 02:21",
      "from": "0118-80E7DFA20",
      "to": "0117-80F095900",
      "amount_paid": 138.73,
      "currency_paid": "Swiss Franc",
      "amount_received": 138.73,
      "currency_received": "Swiss Franc",
      "usd": 151.62,
      "method": "Cheque"
     },
     {
      "id": "T8",
      "time": "2022-09-09 19:13",
      "from": "0117-80F095900",
      "to": "0240229-80F68B9B0",
      "amount_paid": 270.65,
      "currency_paid": "Swiss Franc",
      "amount_received": 270.65,
      "currency_received": "Swiss Franc",
      "usd": 295.79,
      "method": "Cheque"
     },
     {
      "id": "T9",
      "time": "2022-09-09 19:17",
      "from": "0117-80F095900",
      "to": "0240229-80F68B9B0",
      "amount_paid": 585.12,
      "currency_paid": "Swiss Franc",
      "amount_received": 585.12,
      "currency_received": "Swiss Franc",
      "usd": 639.48,
      "method": "Credit Card"
     },
     {
      "id": "T10",
      "time": "2022-09-10 17:14",
      "from": "0118-80E7DFA20",
      "to": "0117-80F095900",
      "amount_paid": 452.26,
      "currency_paid": "Swiss Franc",
      "amount_received": 452.26,
      "currency_received": "Swiss Franc",
      "usd": 494.27,
      "method": "Credit Card"
     },
     {
      "id": "T11",
      "time": "2022-09-10 17:29",
      "from": "0118-80E7DFA20",
      "to": "0117-80F095900",
      "amount_paid": 138.73,
      "currency_paid": "Swiss Franc",
      "amount_received": 138.73,
      "currency_received": "Swiss Franc",
      "usd": 151.62,
      "method": "Cheque"
     },
     {
      "id": "T12",
      "time": "2022-09-10 21:44",
      "from": "0241021-80F095190",
      "to": "0117-80F095900",
      "amount_paid": 11902.74,
      "currency_paid": "Swiss Franc",
      "amount_received": 11902.74,
      "currency_received": "Swiss Franc",
      "usd": 13008.46,
      "method": "ACH"
     }
    ],
    "transactions_not_shown": 0,
    "links": [
     {
      "from": "0117-80F095900",
      "to": "0240229-80F68B9B0",
      "count": 4,
      "usd": 1870.54
     },
     {
      "from": "0118-80E7DFA20",
      "to": "0117-80F095900",
      "count": 6,
      "usd": 1937.67
     },
     {
      "from": "0241021-80F095190",
      "to": "0117-80F095900",
      "count": 1,
      "usd": 13008.46
     },
     {
      "from": "0341115-80F095780",
      "to": "0117-80F095900",
      "count": 1,
      "usd": 94.98
     }
    ]
   },
   "note": {
    "headline": "12 payments reviewed for account 0117-80F095900",
    "statements": [
     {
      "text": "The account received 8 payments from 3 accounts, worth 15,041.11 US Dollar in total.",
      "transaction_ids": [
       "T3",
       "T4",
       "T5",
       "T6",
       "T7",
       "T10",
       "T11",
       "T12"
      ]
     },
     {
      "text": "The account sent 4 payments to 1 account, worth 1,870.54 US Dollar in total.",
      "transaction_ids": [
       "T1",
       "T2",
       "T8",
       "T9"
      ]
     },
     {
      "text": "The largest payment shown was 11,902.74 Swiss Franc from 0241021-80F095190 to 0117-80F095900 by ACH.",
      "transaction_ids": [
       "T12"
      ]
     }
    ],
    "pattern": "collection",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    [],
    []
   ],
   "outcome": {
    "laundering": false,
    "laundering_transactions": []
   }
  },
  {
   "rank": 251,
   "score": 0.46,
   "evidence": {
    "alert_id": "A0251",
    "account": "002991-8025D1EB0",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Share of payments made by ACH on the alert day",
     "Incoming: largest single payment on the alert day",
     "Share of payments made by cheque on the alert day",
     "Incoming: total value over three days",
     "Share of payments made by ACH over three days"
    ],
    "rules_triggered": [],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-08 12:41",
      "from": "01467-801227620",
      "to": "002991-8025D1EB0",
      "amount_paid": 274.46,
      "currency_paid": "US Dollar",
      "amount_received": 274.46,
      "currency_received": "US Dollar",
      "usd": 274.46,
      "method": "Credit Card"
     },
     {
      "id": "T2",
      "time": "2022-09-09 03:22",
      "from": "01467-801227620",
      "to": "002991-8025D1EB0",
      "amount_paid": 274.46,
      "currency_paid": "US Dollar",
      "amount_received": 274.46,
      "currency_received": "US Dollar",
      "usd": 274.46,
      "method": "Credit Card"
     },
     {
      "id": "T3",
      "time": "2022-09-10 22:39",
      "from": "0138395-80F1404E0",
      "to": "002991-8025D1EB0",
      "amount_paid": 14678.2,
      "currency_paid": "US Dollar",
      "amount_received": 14678.2,
      "currency_received": "US Dollar",
      "usd": 14678.2,
      "method": "ACH"
     }
    ],
    "transactions_not_shown": 0,
    "links": [
     {
      "from": "0138395-80F1404E0",
      "to": "002991-8025D1EB0",
      "count": 1,
      "usd": 14678.2
     },
     {
      "from": "01467-801227620",
      "to": "002991-8025D1EB0",
      "count": 2,
      "usd": 548.92
     }
    ]
   },
   "note": {
    "headline": "3 payments reviewed for account 002991-8025D1EB0",
    "statements": [
     {
      "text": "The account received 3 payments from 2 accounts, worth 15,227.12 US Dollar in total.",
      "transaction_ids": [
       "T1",
       "T2",
       "T3"
      ]
     },
     {
      "text": "The largest payment shown was 14,678.20 US Dollar from 0138395-80F1404E0 to 002991-8025D1EB0 by ACH.",
      "transaction_ids": [
       "T3"
      ]
     }
    ],
    "pattern": "unclear",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    []
   ],
   "outcome": {
    "laundering": true,
    "laundering_transactions": [
     "T3"
    ]
   }
  },
  {
   "rank": 276,
   "score": 0.4211,
   "evidence": {
    "alert_id": "A0276",
    "account": "001655-801C0A920",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Share of payments made by ACH on the alert day",
     "Share of payments made by ACH over three days",
     "Share of payments made by cheque on the alert day",
     "A counterparty with many receivers",
     "Incoming: number of payments over three days"
    ],
    "rules_triggered": [],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-09 17:46",
      "from": "001655-801C0A920",
      "to": "001916-801C0D550",
      "amount_paid": 2236.81,
      "currency_paid": "Euro",
      "amount_received": 2236.81,
      "currency_received": "Euro",
      "usd": 2621.06,
      "method": "ACH"
     },
     {
      "id": "T2",
      "time": "2022-09-10 08:39",
      "from": "0118-8000E0CA0",
      "to": "001655-801C0A920",
      "amount_paid": 2559.45,
      "currency_paid": "Euro",
      "amount_received": 2559.45,
      "currency_received": "Euro",
      "usd": 2999.12,
      "method": "ACH"
     }
    ],
    "transactions_not_shown": 0,
    "links": [
     {
      "from": "001655-801C0A920",
      "to": "001916-801C0D550",
      "count": 1,
      "usd": 2621.06
     },
     {
      "from": "0118-8000E0CA0",
      "to": "001655-801C0A920",
      "count": 1,
      "usd": 2999.12
     }
    ]
   },
   "note": {
    "headline": "2 payments reviewed for account 001655-801C0A920",
    "statements": [
     {
      "text": "The account received 1 payment from 1 account, worth 2,999.12 US Dollar in total.",
      "transaction_ids": [
       "T2"
      ]
     },
     {
      "text": "The account sent 1 payment to 1 account, worth 2,621.06 US Dollar in total.",
      "transaction_ids": [
       "T1"
      ]
     },
     {
      "text": "The largest payment shown was 2,559.45 Euro from 0118-8000E0CA0 to 001655-801C0A920 by ACH.",
      "transaction_ids": [
       "T2"
      ]
     }
    ],
    "pattern": "pass_through",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    [],
    []
   ],
   "outcome": {
    "laundering": true,
    "laundering_transactions": [
     "T2"
    ]
   }
  },
  {
   "rank": 301,
   "score": 0.3838,
   "evidence": {
    "alert_id": "A0301",
    "account": "027103-811D34B50",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Share of payments made by ACH on the alert day",
     "Number of currencies used over three days",
     "Share of payments made by ACH over three days",
     "A counterparty with many senders",
     "Share of payments made by cheque on the alert day"
    ],
    "rules_triggered": [],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-08 17:59",
      "from": "027103-811D34B50",
      "to": "006075-803601230",
      "amount_paid": 12031.29,
      "currency_paid": "US Dollar",
      "amount_received": 12031.29,
      "currency_received": "US Dollar",
      "usd": 12031.29,
      "method": "ACH"
     },
     {
      "id": "T2",
      "time": "2022-09-09 07:21",
      "from": "035550-811D34970",
      "to": "027103-811D34B50",
      "amount_paid": 393.97,
      "currency_paid": "Euro",
      "amount_received": 393.97,
      "currency_received": "Euro",
      "usd": 461.65,
      "method": "ACH"
     },
     {
      "id": "T3",
      "time": "2022-09-10 03:19",
      "from": "027103-811D34B50",
      "to": "011657-811D34880",
      "amount_paid": 3512.29,
      "currency_paid": "Euro",
      "amount_received": 3512.29,
      "currency_received": "Euro",
      "usd": 4115.64,
      "method": "ACH"
     }
    ],
    "transactions_not_shown": 0,
    "links": [
     {
      "from": "027103-811D34B50",
      "to": "006075-803601230",
      "count": 1,
      "usd": 12031.29
     },
     {
      "from": "027103-811D34B50",
      "to": "011657-811D34880",
      "count": 1,
      "usd": 4115.64
     },
     {
      "from": "035550-811D34970",
      "to": "027103-811D34B50",
      "count": 1,
      "usd": 461.65
     }
    ]
   },
   "note": {
    "headline": "3 payments reviewed for account 027103-811D34B50",
    "statements": [
     {
      "text": "The account received 1 payment from 1 account, worth 461.65 US Dollar in total.",
      "transaction_ids": [
       "T2"
      ]
     },
     {
      "text": "The account sent 2 payments to 2 accounts, worth 16,146.93 US Dollar in total.",
      "transaction_ids": [
       "T1",
       "T3"
      ]
     },
     {
      "text": "The largest payment shown was 12,031.29 US Dollar from 027103-811D34B50 to 006075-803601230 by ACH.",
      "transaction_ids": [
       "T1"
      ]
     }
    ],
    "pattern": "pass_through",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    [],
    []
   ],
   "outcome": {
    "laundering": false,
    "laundering_transactions": [
     "T1"
    ]
   }
  },
  {
   "rank": 326,
   "score": 0.3304,
   "evidence": {
    "alert_id": "A0326",
    "account": "013345-80E302FE0",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Share of payments made by ACH on the alert day",
     "Incoming: largest single payment on the alert day",
     "Share of payments made by cheque on the alert day",
     "Incoming: total value over three days",
     "Incoming: total value on the alert day"
    ],
    "rules_triggered": [],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-10 00:13",
      "from": "0223090-80E302F90",
      "to": "013345-80E302FE0",
      "amount_paid": 9123.51,
      "currency_paid": "Euro",
      "amount_received": 9123.51,
      "currency_received": "Euro",
      "usd": 10690.78,
      "method": "ACH"
     }
    ],
    "transactions_not_shown": 0,
    "links": [
     {
      "from": "0223090-80E302F90",
      "to": "013345-80E302FE0",
      "count": 1,
      "usd": 10690.78
     }
    ]
   },
   "note": {
    "headline": "1 payment reviewed for account 013345-80E302FE0",
    "statements": [
     {
      "text": "The account received 1 payment from 1 account, worth 10,690.78 US Dollar in total.",
      "transaction_ids": [
       "T1"
      ]
     },
     {
      "text": "The largest payment shown was 9,123.51 Euro from 0223090-80E302F90 to 013345-80E302FE0 by ACH.",
      "transaction_ids": [
       "T1"
      ]
     }
    ],
    "pattern": "unclear",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    []
   ],
   "outcome": {
    "laundering": false,
    "laundering_transactions": []
   }
  },
  {
   "rank": 351,
   "score": 0.3048,
   "evidence": {
    "alert_id": "A0351",
    "account": "004-804C83660",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Share of payments made by ACH on the alert day",
     "Incoming: largest single payment on the alert day",
     "Share of payments made by cheque on the alert day",
     "Share of payments made by ACH over three days",
     "Incoming: total value over three days"
    ],
    "rules_triggered": [],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-08 00:31",
      "from": "004-804C83660",
      "to": "0112078-8084CA980",
      "amount_paid": 190493.71,
      "currency_paid": "Yuan",
      "amount_received": 190493.71,
      "currency_received": "Yuan",
      "usd": 28442.09,
      "method": "Cheque"
     },
     {
      "id": "T2",
      "time": "2022-09-08 00:32",
      "from": "004-804C83660",
      "to": "0112078-8084CA980",
      "amount_paid": 52659.44,
      "currency_paid": "Yuan",
      "amount_received": 52659.44,
      "currency_received": "Yuan",
      "usd": 7862.43,
      "method": "Credit Card"
     },
     {
      "id": "T3",
      "time": "2022-09-09 10:55",
      "from": "004-804C83660",
      "to": "0112078-8084CA980",
      "amount_paid": 52659.44,
      "currency_paid": "Yuan",
      "amount_received": 52659.44,
      "currency_received": "Yuan",
      "usd": 7862.43,
      "method": "Credit Card"
     },
     {
      "id": "T4",
      "time": "2022-09-09 10:59",
      "from": "004-804C83660",
      "to": "0112078-8084CA980",
      "amount_paid": 190493.71,
      "currency_paid": "Yuan",
      "amount_received": 190493.71,
      "currency_received": "Yuan",
      "usd": 28442.09,
      "method": "Cheque"
     },
     {
      "id": "T5",
      "time": "2022-09-09 21:16",
      "from": "004-804C83660",
      "to": "009691-8120F91A0",
      "amount_paid": 59695.59,
      "currency_paid": "Yuan",
      "amount_received": 59695.59,
      "currency_received": "Yuan",
      "usd": 8912.98,
      "method": "Credit Card"
     },
     {
      "id": "T6",
      "time": "2022-09-09 21:17",
      "from": "004-804C83660",
      "to": "009691-8120F91A0",
      "amount_paid": 22143.93,
      "currency_paid": "Yuan",
      "amount_received": 22143.93,
      "currency_received": "Yuan",
      "usd": 3306.25,
      "method": "Cheque"
     },
     {
      "id": "T7",
      "time": "2022-09-10 07:21",
      "from": "019818-8084ABAC0",
      "to": "004-804C83660",
      "amount_paid": 129361.78,
      "currency_paid": "Yuan",
      "amount_received": 129361.78,
      "currency_received": "Yuan",
      "usd": 19314.65,
      "method": "ACH"
     }
    ],
    "transactions_not_shown": 0,
    "links": [
     {
      "from": "004-804C83660",
      "to": "009691-8120F91A0",
      "count": 2,
      "usd": 12219.23
     },
     {
      "from": "004-804C83660",
      "to": "0112078-8084CA980",
      "count": 4,
      "usd": 72609.04
     },
     {
      "from": "019818-8084ABAC0",
      "to": "004-804C83660",
      "count": 1,
      "usd": 19314.65
     }
    ]
   },
   "note": {
    "headline": "7 payments reviewed for account 004-804C83660",
    "statements": [
     {
      "text": "The account received 1 payment from 1 account, worth 19,314.65 US Dollar in total.",
      "transaction_ids": [
       "T7"
      ]
     },
     {
      "text": "The account sent 6 payments to 2 accounts, worth 84,828.27 US Dollar in total.",
      "transaction_ids": [
       "T1",
       "T2",
       "T3",
       "T4",
       "T5",
       "T6"
      ]
     },
     {
      "text": "The largest payment shown was 190,493.71 Yuan from 004-804C83660 to 0112078-8084CA980 by Cheque.",
      "transaction_ids": [
       "T1"
      ]
     }
    ],
    "pattern": "pass_through",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    [],
    []
   ],
   "outcome": {
    "laundering": false,
    "laundering_transactions": []
   }
  },
  {
   "rank": 376,
   "score": 0.2811,
   "evidence": {
    "alert_id": "A0376",
    "account": "0236418-80D502DF0",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Share of payments made by ACH on the alert day",
     "Incoming: number of counterparties on the alert day",
     "Incoming: largest single payment on the alert day",
     "Incoming: number of counterparties over three days",
     "Share of payments made by ACH over three days"
    ],
    "rules_triggered": [
     "Unusually large total value in one day",
     "Money received from unusually many accounts",
     "Repeated payments just under 10,000 US dollars"
    ],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-10 18:00",
      "from": "001241-80D45F6F0",
      "to": "0236418-80D502DF0",
      "amount_paid": 45536.98,
      "currency_paid": "US Dollar",
      "amount_received": 45536.98,
      "currency_received": "US Dollar",
      "usd": 45536.98,
      "method": "ACH"
     },
     {
      "id": "T2",
      "time": "2022-09-10 18:03",
      "from": "0010344-80D504380",
      "to": "0236418-80D502DF0",
      "amount_paid": 36984.1,
      "currency_paid": "US Dollar",
      "amount_received": 36984.1,
      "currency_received": "US Dollar",
      "usd": 36984.1,
      "method": "ACH"
     },
     {
      "id": "T3",
      "time": "2022-09-10 18:05",
      "from": "012381-80D4686D0",
      "to": "0236418-80D502DF0",
      "amount_paid": 40349.9,
      "currency_paid": "US Dollar",
      "amount_received": 40349.9,
      "currency_received": "US Dollar",
      "usd": 40349.9,
      "method": "ACH"
     },
     {
      "id": "T4",
      "time": "2022-09-10 18:05",
      "from": "0035925-80D50B8D0",
      "to": "0236418-80D502DF0",
      "amount_paid": 48654.8,
      "currency_paid": "US Dollar",
      "amount_received": 48654.8,
      "currency_received": "US Dollar",
      "usd": 48654.8,
      "method": "Cheque"
     },
     {
      "id": "T5",
      "time": "2022-09-10 18:05",
      "from": "010-80D4F8410",
      "to": "0236418-80D502DF0",
      "amount_paid": 21051.77,
      "currency_paid": "US Dollar",
      "amount_received": 21051.77,
      "currency_received": "US Dollar",
      "usd": 21051.77,
      "method": "ACH"
     },
     {
      "id": "T6",
      "time": "2022-09-10 18:07",
      "from": "0015625-80D4FE680",
      "to": "0236418-80D502DF0",
      "amount_paid": 26802.02,
      "currency_paid": "US Dollar",
      "amount_received": 26802.02,
      "currency_received": "US Dollar",
      "usd": 26802.02,
      "method": "ACH"
     },
     {
      "id": "T7",
      "time": "2022-09-10 18:08",
      "from": "008798-80D48E060",
      "to": "0236418-80D502DF0",
      "amount_paid": 11829.72,
      "currency_paid": "US Dollar",
      "amount_received": 11829.72,
      "currency_received": "US Dollar",
      "usd": 11829.72,
      "method": "ACH"
     },
     {
      "id": "T8",
      "time": "2022-09-10 18:10",
      "from": "0010614-80D508580",
      "to": "0236418-80D502DF0",
      "amount_paid": 45737960.06,
      "currency_paid": "US Dollar",
      "amount_received": 45737960.06,
      "currency_received": "US Dollar",
      "usd": 45737960.06,
      "method": "Cheque"
     },
     {
      "id": "T9",
      "time": "2022-09-10 18:12",
      "from": "028771-80D5044C0",
      "to": "0236418-80D502DF0",
      "amount_paid": 18401.73,
      "currency_paid": "US Dollar",
      "amount_received": 18401.73,
      "currency_received": "US Dollar",
      "usd": 18401.73,
      "method": "ACH"
     },
     {
      "id": "T10",
      "time": "2022-09-10 18:12",
      "from": "0227786-80D4F83C0",
      "to": "0236418-80D502DF0",
      "amount_paid": 13338.36,
      "currency_paid": "US Dollar",
      "amount_received": 13338.36,
      "currency_received": "US Dollar",
      "usd": 13338.36,
      "method": "ACH"
     },
     {
      "id": "T11",
      "time": "2022-09-10 18:14",
      "from": "0036056-80D45F420",
      "to": "0236418-80D502DF0",
      "amount_paid": 22706.4,
      "currency_paid": "US Dollar",
      "amount_received": 22706.4,
      "currency_received": "US Dollar",
      "usd": 22706.4,
      "method": "Cheque"
     },
     {
      "id": "T12",
      "time": "2022-09-10 18:14",
      "from": "023402-80D463950",
      "to": "0236418-80D502DF0",
      "amount_paid": 25094.72,
      "currency_paid": "US Dollar",
      "amount_received": 25094.72,
      "currency_received": "US Dollar",
      "usd": 25094.72,
      "method": "ACH"
     },
     {
      "id": "T13",
      "time": "2022-09-10 18:14",
      "from": "011471-80D4B1A50",
      "to": "0236418-80D502DF0",
      "amount_paid": 26395.98,
      "currency_paid": "US Dollar",
      "amount_received": 26395.98,
      "currency_received": "US Dollar",
      "usd": 26395.98,
      "method": "ACH"
     },
     {
      "id": "T14",
      "time": "2022-09-10 18:16",
      "from": "0221691-80D469380",
      "to": "0236418-80D502DF0",
      "amount_paid": 45395.35,
      "currency_paid": "US Dollar",
      "amount_received": 45395.35,
      "currency_received": "US Dollar",
      "usd": 45395.35,
      "method": "Cheque"
     },
     {
      "id": "T15",
      "time": "2022-09-10 18:16",
      "from": "0217680-80D4FE9F0",
      "to": "0236418-80D502DF0",
      "amount_paid": 32791.65,
      "currency_paid": "US Dollar",
      "amount_received": 32791.65,
      "currency_received": "US Dollar",
      "usd": 32791.65,
      "method": "ACH"
     },
     {
      "id": "T16",
      "time": "2022-09-10 18:17",
      "from": "021550-80D5069D0",
      "to": "0236418-80D502DF0",
      "amount_paid": 16203.2,
      "currency_paid": "US Dollar",
      "amount_received": 16203.2,
      "currency_received": "US Dollar",
      "usd": 16203.2,
      "method": "ACH"
     },
     {
      "id": "T17",
      "time": "2022-09-10 18:17",
      "from": "014433-80D4F8460",
      "to": "0236418-80D502DF0",
      "amount_paid": 24888.41,
      "currency_paid": "US Dollar",
      "amount_received": 24888.41,
      "currency_received": "US Dollar",
      "usd": 24888.41,
      "method": "ACH"
     },
     {
      "id": "T18",
      "time": "2022-09-10 18:18",
      "from": "0214609-80D4FFBF0",
      "to": "0236418-80D502DF0",
      "amount_paid": 26355.96,
      "currency_paid": "US Dollar",
      "amount_received": 26355.96,
      "currency_received": "US Dollar",
      "usd": 26355.96,
      "method": "ACH"
     },
     {
      "id": "T19",
      "time": "2022-09-10 18:18",
      "from": "0017753-80D4FC050",
      "to": "0236418-80D502DF0",
      "amount_paid": 38223.16,
      "currency_paid": "US Dollar",
      "amount_received": 38223.16,
      "currency_received": "US Dollar",
      "usd": 38223.16,
      "method": "ACH"
     },
     {
      "id": "T20",
      "time": "2022-09-10 18:19",
      "from": "0011642-80D463640",
      "to": "0236418-80D502DF0",
      "amount_paid": 45720.05,
      "currency_paid": "US Dollar",
      "amount_received": 45720.05,
      "currency_received": "US Dollar",
      "usd": 45720.05,
      "method": "ACH"
     },
     {
      "id": "T21",
      "time": "2022-09-10 18:22",
      "from": "0129470-80D502E40",
      "to": "0236418-80D502DF0",
      "amount_paid": 24898.82,
      "currency_paid": "US Dollar",
      "amount_received": 24898.82,
      "currency_received": "US Dollar",
      "usd": 24898.82,
      "method": "ACH"
     },
     {
      "id": "T22",
      "time": "2022-09-10 18:23",
      "from": "0115359-80D5043D0",
      "to": "0236418-80D502DF0",
      "amount_paid": 21767.22,
      "currency_paid": "US Dollar",
      "amount_received": 21767.22,
      "currency_received": "US Dollar",
      "usd": 21767.22,
      "method": "Cheque"
     },
     {
      "id": "T23",
      "time": "2022-09-10 18:23",
      "from": "0121358-80D502EE0",
      "to": "0236418-80D502DF0",
      "amount_paid": 47762.7,
      "currency_paid": "US Dollar",
      "amount_received": 47762.7,
      "currency_received": "US Dollar",
      "usd": 47762.7,
      "method": "ACH"
     },
     {
      "id": "T24",
      "time": "2022-09-10 18:23",
      "from": "0123773-80D462DD0",
      "to": "0236418-80D502DF0",
      "amount_paid": 33613.37,
      "currency_paid": "US Dollar",
      "amount_received": 33613.37,
      "currency_received": "US Dollar",
      "usd": 33613.37,
      "method": "ACH"
     },
     {
      "id": "T25",
      "time": "2022-09-10 18:24",
      "from": "0222664-80D500BD0",
      "to": "0236418-80D502DF0",
      "amount_paid": 37250.34,
      "currency_paid": "US Dollar",
      "amount_received": 37250.34,
      "currency_received": "US Dollar",
      "usd": 37250.34,
      "method": "ACH"
     },
     {
      "id": "T26",
      "time": "2022-09-10 18:24",
      "from": "0010232-80D464890",
      "to": "0236418-80D502DF0",
      "amount_paid": 48266.82,
      "currency_paid": "US Dollar",
      "amount_received": 48266.82,
      "currency_received": "US Dollar",
      "usd": 48266.82,
      "method": "Cheque"
     },
     {
      "id": "T27",
      "time": "2022-09-10 18:25",
      "from": "0226925-80D5040C0",
      "to": "0236418-80D502DF0",
      "amount_paid": 9195.94,
      "currency_paid": "US Dollar",
      "amount_received": 9195.94,
      "currency_received": "US Dollar",
      "usd": 9195.94,
      "method": "ACH"
     },
     {
      "id": "T28",
      "time": "2022-09-10 18:26",
      "from": "012381-80D506980",
      "to": "0236418-80D502DF0",
      "amount_paid": 10478.08,
      "currency_paid": "US Dollar",
      "amount_received": 10478.08,
      "currency_received": "US Dollar",
      "usd": 10478.08,
      "method": "ACH"
     },
     {
      "id": "T29",
      "time": "2022-09-10 18:28",
      "from": "023402-80D50B7E0",
      "to": "0236418-80D502DF0",
      "amount_paid": 25206.21,
      "currency_paid": "US Dollar",
      "amount_received": 25206.21,
      "currency_received": "US Dollar",
      "usd": 25206.21,
      "method": "ACH"
     },
     {
      "id": "T30",
      "time": "2022-09-10 18:28",
      "from": "0035684-80D4B1AF0",
      "to": "0236418-80D502DF0",
      "amount_paid": 21002.1,
      "currency_paid": "US Dollar",
      "amount_received": 21002.1,
      "currency_received": "US Dollar",
      "usd": 21002.1,
      "method": "ACH"
     }
    ],
    "transactions_not_shown": 10,
    "links": [
     {
      "from": "0010232-80D464890",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 48266.82
     },
     {
      "from": "0010344-80D504380",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 36984.1
     },
     {
      "from": "0010614-80D508580",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 45737960.06
     },
     {
      "from": "0011642-80D463640",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 45720.05
     },
     {
      "from": "001241-80D45F6F0",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 45536.98
     },
     {
      "from": "0015625-80D4FE680",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 26802.02
     },
     {
      "from": "0017753-80D4FC050",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 38223.16
     },
     {
      "from": "0035684-80D4B1AF0",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 21002.1
     },
     {
      "from": "0035925-80D50B8D0",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 48654.8
     },
     {
      "from": "0036056-80D45F420",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 22706.4
     },
     {
      "from": "008798-80D48E060",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 11829.72
     },
     {
      "from": "010-80D4F8410",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 21051.77
     },
     {
      "from": "011471-80D4B1A50",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 26395.98
     },
     {
      "from": "0115359-80D5043D0",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 21767.22
     },
     {
      "from": "0121358-80D502EE0",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 47762.7
     },
     {
      "from": "0123773-80D462DD0",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 33613.37
     },
     {
      "from": "012381-80D4686D0",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 40349.9
     },
     {
      "from": "012381-80D506980",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 10478.08
     },
     {
      "from": "0129470-80D502E40",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 24898.82
     },
     {
      "from": "014433-80D4F8460",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 24888.41
     },
     {
      "from": "0214609-80D4FFBF0",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 26355.96
     },
     {
      "from": "021550-80D5069D0",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 16203.2
     },
     {
      "from": "0217680-80D4FE9F0",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 32791.65
     },
     {
      "from": "0221691-80D469380",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 45395.35
     },
     {
      "from": "0222664-80D500BD0",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 37250.34
     },
     {
      "from": "0226925-80D5040C0",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 9195.94
     },
     {
      "from": "0227786-80D4F83C0",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 13338.36
     },
     {
      "from": "023402-80D463950",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 25094.72
     },
     {
      "from": "023402-80D50B7E0",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 25206.21
     },
     {
      "from": "028771-80D5044C0",
      "to": "0236418-80D502DF0",
      "count": 1,
      "usd": 18401.73
     }
    ]
   },
   "note": {
    "headline": "30 payments reviewed for account 0236418-80D502DF0",
    "statements": [
     {
      "text": "Among the payments shown, the account received 30 payments from 30 accounts, worth 46,584,125.92 US Dollar in total.",
      "transaction_ids": [
       "T1",
       "T2",
       "T3",
       "T4",
       "T5",
       "T6",
       "T7",
       "T8",
       "T9",
       "T10",
       "T11",
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T17",
       "T18",
       "T19",
       "T20",
       "T21",
       "T22",
       "T23",
       "T24",
       "T25",
       "T26",
       "T27",
       "T28",
       "T29",
       "T30"
      ]
     },
     {
      "text": "The largest payment shown was 45,737,960.06 US Dollar from 0010614-80D508580 to 0236418-80D502DF0 by Cheque.",
      "transaction_ids": [
       "T8"
      ]
     }
    ],
    "pattern": "collection",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    []
   ],
   "outcome": {
    "laundering": false,
    "laundering_transactions": []
   }
  },
  {
   "rank": 401,
   "score": 0.2563,
   "evidence": {
    "alert_id": "A0401",
    "account": "0012461-80B7D17C0",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Share of payments made by ACH on the alert day",
     "Incoming: largest single payment on the alert day",
     "Share of payments made by cheque on the alert day",
     "Share of payments made by ACH over three days",
     "Incoming: largest single payment over three days"
    ],
    "rules_triggered": [],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-08 01:30",
      "from": "010-805304BF0",
      "to": "0012461-80B7D17C0",
      "amount_paid": 1256.36,
      "currency_paid": "Euro",
      "amount_received": 1256.36,
      "currency_received": "Euro",
      "usd": 1472.18,
      "method": "Credit Card"
     },
     {
      "id": "T2",
      "time": "2022-09-08 01:47",
      "from": "010-805304BF0",
      "to": "0012461-80B7D17C0",
      "amount_paid": 1073.33,
      "currency_paid": "Euro",
      "amount_received": 1073.33,
      "currency_received": "Euro",
      "usd": 1257.71,
      "method": "Cheque"
     },
     {
      "id": "T3",
      "time": "2022-09-09 16:09",
      "from": "010-805304BF0",
      "to": "0012461-80B7D17C0",
      "amount_paid": 1256.36,
      "currency_paid": "Euro",
      "amount_received": 1256.36,
      "currency_received": "Euro",
      "usd": 1472.18,
      "method": "Credit Card"
     },
     {
      "id": "T4",
      "time": "2022-09-09 16:16",
      "from": "010-805304BF0",
      "to": "0012461-80B7D17C0",
      "amount_paid": 1073.33,
      "currency_paid": "Euro",
      "amount_received": 1073.33,
      "currency_received": "Euro",
      "usd": 1257.71,
      "method": "Cheque"
     },
     {
      "id": "T5",
      "time": "2022-09-10 23:13",
      "from": "0220888-80B7D1770",
      "to": "0012461-80B7D17C0",
      "amount_paid": 14416.0,
      "currency_paid": "Euro",
      "amount_received": 14416.0,
      "currency_received": "Euro",
      "usd": 16892.43,
      "method": "ACH"
     }
    ],
    "transactions_not_shown": 0,
    "links": [
     {
      "from": "010-805304BF0",
      "to": "0012461-80B7D17C0",
      "count": 4,
      "usd": 5459.78
     },
     {
      "from": "0220888-80B7D1770",
      "to": "0012461-80B7D17C0",
      "count": 1,
      "usd": 16892.43
     }
    ]
   },
   "note": {
    "headline": "5 payments reviewed for account 0012461-80B7D17C0",
    "statements": [
     {
      "text": "The account received 5 payments from 2 accounts, worth 22,352.21 US Dollar in total.",
      "transaction_ids": [
       "T1",
       "T2",
       "T3",
       "T4",
       "T5"
      ]
     },
     {
      "text": "The largest payment shown was 14,416.00 Euro from 0220888-80B7D1770 to 0012461-80B7D17C0 by ACH.",
      "transaction_ids": [
       "T5"
      ]
     }
    ],
    "pattern": "unclear",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    []
   ],
   "outcome": {
    "laundering": false,
    "laundering_transactions": []
   }
  },
  {
   "rank": 426,
   "score": 0.2346,
   "evidence": {
    "alert_id": "A0426",
    "account": "021575-800E841B0",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Share of payments made by ACH on the alert day",
     "Number of currencies used over three days",
     "Outgoing: largest single payment on the alert day",
     "Share of payments made by cheque on the alert day",
     "Share of payments made by ACH over three days"
    ],
    "rules_triggered": [],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-08 10:46",
      "from": "021575-800E841B0",
      "to": "0010441-80B7A28F0",
      "amount_paid": 16394.32,
      "currency_paid": "Euro",
      "amount_received": 16394.32,
      "currency_received": "Euro",
      "usd": 19210.59,
      "method": "Cheque"
     },
     {
      "id": "T2",
      "time": "2022-09-08 10:57",
      "from": "021575-800E841B0",
      "to": "0010441-80B7A28F0",
      "amount_paid": 34011.14,
      "currency_paid": "Euro",
      "amount_received": 34011.14,
      "currency_received": "Euro",
      "usd": 39853.69,
      "method": "Cash"
     },
     {
      "id": "T3",
      "time": "2022-09-08 11:57",
      "from": "021575-800E841B0",
      "to": "01420-800E83F10",
      "amount_paid": 8771.82,
      "currency_paid": "US Dollar",
      "amount_received": 8771.82,
      "currency_received": "US Dollar",
      "usd": 8771.82,
      "method": "ACH"
     },
     {
      "id": "T4",
      "time": "2022-09-09 00:00",
      "from": "021575-800E841B0",
      "to": "0010441-80B7A28F0",
      "amount_paid": 16394.32,
      "currency_paid": "Euro",
      "amount_received": 16394.32,
      "currency_received": "Euro",
      "usd": 19210.59,
      "method": "Cheque"
     },
     {
      "id": "T5",
      "time": "2022-09-09 00:22",
      "from": "021575-800E841B0",
      "to": "0010441-80B7A28F0",
      "amount_paid": 34011.14,
      "currency_paid": "Euro",
      "amount_received": 34011.14,
      "currency_received": "Euro",
      "usd": 39853.69,
      "method": "Cash"
     },
     {
      "id": "T6",
      "time": "2022-09-10 05:43",
      "from": "021575-800E841B0",
      "to": "00220-800E97810",
      "amount_paid": 1721.0,
      "currency_paid": "US Dollar",
      "amount_received": 1721.0,
      "currency_received": "US Dollar",
      "usd": 1721.0,
      "method": "ACH"
     },
     {
      "id": "T7",
      "time": "2022-09-10 06:32",
      "from": "021575-800E841B0",
      "to": "01420-800E83F10",
      "amount_paid": 7805.33,
      "currency_paid": "US Dollar",
      "amount_received": 7805.33,
      "currency_received": "US Dollar",
      "usd": 7805.33,
      "method": "ACH"
     }
    ],
    "transactions_not_shown": 0,
    "links": [
     {
      "from": "01420-800E83F10",
      "to": "00220-800E97810",
      "count": 1,
      "usd": 933.89
     },
     {
      "from": "021575-800E841B0",
      "to": "0010441-80B7A28F0",
      "count": 4,
      "usd": 118128.57
     },
     {
      "from": "021575-800E841B0",
      "to": "00220-800E97810",
      "count": 1,
      "usd": 1721.0
     },
     {
      "from": "021575-800E841B0",
      "to": "01420-800E83F10",
      "count": 2,
      "usd": 16577.15
     }
    ]
   },
   "note": {
    "headline": "7 payments reviewed for account 021575-800E841B0",
    "statements": [
     {
      "text": "The account sent 7 payments to 3 accounts, worth 136,426.71 US Dollar in total.",
      "transaction_ids": [
       "T1",
       "T2",
       "T3",
       "T4",
       "T5",
       "T6",
       "T7"
      ]
     },
     {
      "text": "The largest payment shown was 34,011.14 Euro from 021575-800E841B0 to 0010441-80B7A28F0 by Cash.",
      "transaction_ids": [
       "T2"
      ]
     }
    ],
    "pattern": "distribution",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    []
   ],
   "outcome": {
    "laundering": false,
    "laundering_transactions": []
   }
  },
  {
   "rank": 451,
   "score": 0.2216,
   "evidence": {
    "alert_id": "A0451",
    "account": "0247280-8115096D0",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Share of payments made by ACH on the alert day",
     "Outgoing: largest single payment on the alert day",
     "Share of payments made by ACH over three days",
     "Outgoing: total value on the alert day",
     "Outgoing: largest single payment over three days"
    ],
    "rules_triggered": [],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-10 06:07",
      "from": "0247280-8115096D0",
      "to": "0143598-811509680",
      "amount_paid": 63931.84,
      "currency_paid": "Shekel",
      "amount_received": 63931.84,
      "currency_received": "Shekel",
      "usd": 18931.55,
      "method": "ACH"
     }
    ],
    "transactions_not_shown": 0,
    "links": [
     {
      "from": "0247280-8115096D0",
      "to": "0143598-811509680",
      "count": 1,
      "usd": 18931.55
     }
    ]
   },
   "note": {
    "headline": "1 payment reviewed for account 0247280-8115096D0",
    "statements": [
     {
      "text": "The account sent 1 payment to 1 account, worth 18,931.55 US Dollar in total.",
      "transaction_ids": [
       "T1"
      ]
     },
     {
      "text": "The largest payment shown was 63,931.84 Shekel from 0247280-8115096D0 to 0143598-811509680 by ACH.",
      "transaction_ids": [
       "T1"
      ]
     }
    ],
    "pattern": "unclear",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    []
   ],
   "outcome": {
    "laundering": false,
    "laundering_transactions": []
   }
  },
  {
   "rank": 476,
   "score": 0.2098,
   "evidence": {
    "alert_id": "A0476",
    "account": "070-1004286F0",
    "alert_date": "2022-09-10",
    "why_flagged": [
     "Outgoing: number of counterparties on the alert day",
     "Outgoing: number of counterparties over three days",
     "Share of payments made by ACH over three days",
     "Outgoing: number of counterparty banks on the alert day",
     "Outgoing: largest single payment on the alert day"
    ],
    "rules_triggered": [
     "Unusually large total value in one day",
     "Money received from unusually many accounts",
     "Money sent to unusually many accounts",
     "Repeated payments just under 10,000 US dollars"
    ],
    "transactions": [
     {
      "id": "T1",
      "time": "2022-09-10 00:28",
      "from": "070-1004286F0",
      "to": "003-802FEF6F0",
      "amount_paid": 6545024.42,
      "currency_paid": "Yuan",
      "amount_received": 6545024.42,
      "currency_received": "Yuan",
      "usd": 977219.36,
      "method": "Cheque"
     },
     {
      "id": "T2",
      "time": "2022-09-10 02:01",
      "from": "070-1004286F0",
      "to": "001267-80B0FC860",
      "amount_paid": 3012082.45,
      "currency_paid": "Yuan",
      "amount_received": 3012082.45,
      "currency_received": "Yuan",
      "usd": 449725.64,
      "method": "Cash"
     },
     {
      "id": "T3",
      "time": "2022-09-10 02:13",
      "from": "070-1004286F0",
      "to": "001267-80B0FC860",
      "amount_paid": 2599597.5,
      "currency_paid": "Yuan",
      "amount_received": 2599597.5,
      "currency_received": "Yuan",
      "usd": 388138.66,
      "method": "Cheque"
     },
     {
      "id": "T4",
      "time": "2022-09-10 03:10",
      "from": "070-1004286F0",
      "to": "018067-803899D40",
      "amount_paid": 2110040.91,
      "currency_paid": "Yuan",
      "amount_received": 2110040.91,
      "currency_received": "Yuan",
      "usd": 315044.33,
      "method": "Cash"
     },
     {
      "id": "T5",
      "time": "2022-09-10 03:25",
      "from": "070-1004286F0",
      "to": "018067-803899D40",
      "amount_paid": 14851693.0,
      "currency_paid": "Yuan",
      "amount_received": 14851693.0,
      "currency_received": "Yuan",
      "usd": 2217464.9,
      "method": "Cheque"
     },
     {
      "id": "T6",
      "time": "2022-09-10 04:12",
      "from": "070-1004286F0",
      "to": "019818-8095E2ED0",
      "amount_paid": 3110990.0,
      "currency_paid": "Yuan",
      "amount_received": 3110990.0,
      "currency_received": "Yuan",
      "usd": 464493.25,
      "method": "Cheque"
     },
     {
      "id": "T7",
      "time": "2022-09-10 04:13",
      "from": "070-1004286F0",
      "to": "009608-80E717870",
      "amount_paid": 1576972.22,
      "currency_paid": "Yuan",
      "amount_received": 1576972.22,
      "currency_received": "Yuan",
      "usd": 235453.33,
      "method": "Cheque"
     },
     {
      "id": "T8",
      "time": "2022-09-10 04:15",
      "from": "070-1004286F0",
      "to": "019818-8095E2ED0",
      "amount_paid": 10041675.56,
      "currency_paid": "Yuan",
      "amount_received": 10041675.56,
      "currency_received": "Yuan",
      "usd": 1499294.6,
      "method": "Cash"
     },
     {
      "id": "T9",
      "time": "2022-09-10 05:04",
      "from": "070-1004286F0",
      "to": "001267-805C9E910",
      "amount_paid": 11039856.62,
      "currency_paid": "Yuan",
      "amount_received": 11039856.62,
      "currency_received": "Yuan",
      "usd": 1648330.23,
      "method": "Cash"
     },
     {
      "id": "T10",
      "time": "2022-09-10 05:12",
      "from": "070-1004286F0",
      "to": "001267-805C9E910",
      "amount_paid": 4994702.1,
      "currency_paid": "Yuan",
      "amount_received": 4994702.1,
      "currency_received": "Yuan",
      "usd": 745745.05,
      "method": "Cheque"
     },
     {
      "id": "T11",
      "time": "2022-09-10 05:43",
      "from": "070-1004286F0",
      "to": "0112078-80B1EECB0",
      "amount_paid": 1813524.29,
      "currency_paid": "Yuan",
      "amount_received": 1813524.29,
      "currency_received": "Yuan",
      "usd": 270772.26,
      "method": "Cheque"
     },
     {
      "id": "T12",
      "time": "2022-09-10 06:06",
      "from": "070-1004286F0",
      "to": "001267-8036BCDB0",
      "amount_paid": 1007378.97,
      "currency_paid": "Yuan",
      "amount_received": 1007378.97,
      "currency_received": "Yuan",
      "usd": 150408.95,
      "method": "Cash"
     },
     {
      "id": "T13",
      "time": "2022-09-10 06:16",
      "from": "070-1004286F0",
      "to": "001267-8036BCDB0",
      "amount_paid": 1667288.77,
      "currency_paid": "Yuan",
      "amount_received": 1667288.77,
      "currency_received": "Yuan",
      "usd": 248938.24,
      "method": "Cheque"
     },
     {
      "id": "T14",
      "time": "2022-09-10 07:07",
      "from": "070-1004286F0",
      "to": "019723-80F5E6F30",
      "amount_paid": 3734778.06,
      "currency_paid": "Yuan",
      "amount_received": 3734778.06,
      "currency_received": "Yuan",
      "usd": 557629.31,
      "method": "Cheque"
     },
     {
      "id": "T15",
      "time": "2022-09-10 07:20",
      "from": "070-1004286F0",
      "to": "019723-80F5E6F30",
      "amount_paid": 4420889.98,
      "currency_paid": "Yuan",
      "amount_received": 4420889.98,
      "currency_received": "Yuan",
      "usd": 660070.76,
      "method": "Cash"
     },
     {
      "id": "T16",
      "time": "2022-09-10 07:22",
      "from": "070-1004286F0",
      "to": "008248-812DFD8D0",
      "amount_paid": 69493157.62,
      "currency_paid": "Yuan",
      "amount_received": 69493157.62,
      "currency_received": "Yuan",
      "usd": 10375829.72,
      "method": "Cash"
     },
     {
      "id": "T17",
      "time": "2022-09-10 07:28",
      "from": "070-1004286F0",
      "to": "008248-812DFD8D0",
      "amount_paid": 69292110.33,
      "currency_paid": "Yuan",
      "amount_received": 69292110.33,
      "currency_received": "Yuan",
      "usd": 10345811.91,
      "method": "Cheque"
     },
     {
      "id": "T18",
      "time": "2022-09-10 09:43",
      "from": "070-1004286F0",
      "to": "0013649-80DB12360",
      "amount_paid": 941414.97,
      "currency_paid": "Yuan",
      "amount_received": 941414.97,
      "currency_received": "Yuan",
      "usd": 140560.05,
      "method": "Cash"
     },
     {
      "id": "T19",
      "time": "2022-09-10 12:11",
      "from": "070-1004286F0",
      "to": "0235308-80CD143A0",
      "amount_paid": 1123091.85,
      "currency_paid": "Yuan",
      "amount_received": 1123091.85,
      "currency_received": "Yuan",
      "usd": 167685.71,
      "method": "Cheque"
     },
     {
      "id": "T20",
      "time": "2022-09-10 13:48",
      "from": "070-1004286F0",
      "to": "018067-8084CE3E0",
      "amount_paid": 122408416.57,
      "currency_paid": "Yuan",
      "amount_received": 122408416.57,
      "currency_received": "Yuan",
      "usd": 18276459.59,
      "method": "Cheque"
     },
     {
      "id": "T21",
      "time": "2022-09-10 15:16",
      "from": "070-1004286F0",
      "to": "004-800675DA0",
      "amount_paid": 1251785.76,
      "currency_paid": "Yuan",
      "amount_received": 1251785.76,
      "currency_received": "Yuan",
      "usd": 186900.64,
      "method": "Cash"
     },
     {
      "id": "T22",
      "time": "2022-09-10 15:16",
      "from": "070-1004286F0",
      "to": "018475-8035E3DA0",
      "amount_paid": 13986702.51,
      "currency_paid": "Yuan",
      "amount_received": 13986702.51,
      "currency_received": "Yuan",
      "usd": 2088315.58,
      "method": "Cheque"
     },
     {
      "id": "T23",
      "time": "2022-09-10 15:28",
      "from": "070-1004286F0",
      "to": "004-800675DA0",
      "amount_paid": 7065866.79,
      "currency_paid": "Yuan",
      "amount_received": 7065866.79,
      "currency_received": "Yuan",
      "usd": 1054984.88,
      "method": "Cheque"
     },
     {
      "id": "T24",
      "time": "2022-09-10 17:48",
      "from": "070-1004286F0",
      "to": "004-803946AE0",
      "amount_paid": 892902.88,
      "currency_paid": "Yuan",
      "amount_received": 892902.88,
      "currency_received": "Yuan",
      "usd": 133316.84,
      "method": "Cash"
     },
     {
      "id": "T25",
      "time": "2022-09-10 19:52",
      "from": "070-1004286F0",
      "to": "023146-802FC6EF0",
      "amount_paid": 1297917.39,
      "currency_paid": "Yuan",
      "amount_received": 1297917.39,
      "currency_received": "Yuan",
      "usd": 193788.43,
      "method": "Cheque"
     },
     {
      "id": "T26",
      "time": "2022-09-10 21:06",
      "from": "070-1004286F0",
      "to": "0136808-81155A150",
      "amount_paid": 1819905.53,
      "currency_paid": "Yuan",
      "amount_received": 1819905.53,
      "currency_received": "Yuan",
      "usd": 271725.02,
      "method": "Cheque"
     },
     {
      "id": "T27",
      "time": "2022-09-10 21:16",
      "from": "070-1004286F0",
      "to": "0136808-81155A150",
      "amount_paid": 1497316.55,
      "currency_paid": "Yuan",
      "amount_received": 1497316.55,
      "currency_received": "Yuan",
      "usd": 223560.16,
      "method": "Cash"
     },
     {
      "id": "T28",
      "time": "2022-09-10 22:59",
      "from": "070-1004286F0",
      "to": "019318-803904630",
      "amount_paid": 1326332.71,
      "currency_paid": "Yuan",
      "amount_received": 1326332.71,
      "currency_received": "Yuan",
      "usd": 198031.04,
      "method": "Cheque"
     },
     {
      "id": "T29",
      "time": "2022-09-10 22:59",
      "from": "070-1004286F0",
      "to": "019318-803904630",
      "amount_paid": 1261794.37,
      "currency_paid": "Yuan",
      "amount_received": 1261794.37,
      "currency_received": "Yuan",
      "usd": 188395.0,
      "method": "Cash"
     },
     {
      "id": "T30",
      "time": "2022-09-10 23:39",
      "from": "070-1004286F0",
      "to": "0131808-80CEC81D0",
      "amount_paid": 179481999.99,
      "currency_paid": "Yuan",
      "amount_received": 179481999.99,
      "currency_received": "Yuan",
      "usd": 26797957.29,
      "method": "Cheque"
     }
    ],
    "transactions_not_shown": 5407,
    "links": [
     {
      "from": "070-1004286F0",
      "to": "001267-8036BCDB0",
      "count": 9,
      "usd": 1236555.19
     },
     {
      "from": "070-1004286F0",
      "to": "001267-805C9E910",
      "count": 6,
      "usd": 7182225.85
     },
     {
      "from": "070-1004286F0",
      "to": "001267-80B0FC860",
      "count": 9,
      "usd": 2551340.55
     },
     {
      "from": "070-1004286F0",
      "to": "0013649-80DB12360",
      "count": 9,
      "usd": 761163.57
     },
     {
      "from": "070-1004286F0",
      "to": "003-802FEF6F0",
      "count": 3,
      "usd": 2931658.08
     },
     {
      "from": "070-1004286F0",
      "to": "004-800675DA0",
      "count": 9,
      "usd": 3800633.81
     },
     {
      "from": "070-1004286F0",
      "to": "004-803946AE0",
      "count": 9,
      "usd": 496007.5
     },
     {
      "from": "070-1004286F0",
      "to": "008248-812DFD8D0",
      "count": 6,
      "usd": 62164924.9
     },
     {
      "from": "070-1004286F0",
      "to": "009608-80E717870",
      "count": 9,
      "usd": 715508.44
     },
     {
      "from": "070-1004286F0",
      "to": "0112078-80B1EECB0",
      "count": 3,
      "usd": 812316.78
     },
     {
      "from": "070-1004286F0",
      "to": "0131808-80CEC81D0",
      "count": 3,
      "usd": 80393871.88
     },
     {
      "from": "070-1004286F0",
      "to": "0136808-81155A150",
      "count": 9,
      "usd": 1544137.1
     },
     {
      "from": "070-1004286F0",
      "to": "018067-803899D40",
      "count": 9,
      "usd": 7603978.17
     },
     {
      "from": "070-1004286F0",
      "to": "018067-8084CE3E0",
      "count": 3,
      "usd": 54829378.77
     },
     {
      "from": "070-1004286F0",
      "to": "018475-8035E3DA0",
      "count": 9,
      "usd": 6354192.43
     },
     {
      "from": "070-1004286F0",
      "to": "019318-803904630",
      "count": 9,
      "usd": 1246063.12
     },
     {
      "from": "070-1004286F0",
      "to": "019723-80F5E6F30",
      "count": 9,
      "usd": 3724668.55
     },
     {
      "from": "070-1004286F0",
      "to": "019818-8095E2ED0",
      "count": 9,
      "usd": 5965991.28
     },
     {
      "from": "070-1004286F0",
      "to": "023146-802FC6EF0",
      "count": 3,
      "usd": 581365.29
     },
     {
      "from": "070-1004286F0",
      "to": "0235308-80CD143A0",
      "count": 9,
      "usd": 686422.53
     }
    ]
   },
   "note": {
    "headline": "30 payments reviewed for account 070-1004286F0",
    "statements": [
     {
      "text": "Among the payments shown, the account sent 30 payments to 20 accounts, worth 81,472,050.73 US Dollar in total.",
      "transaction_ids": [
       "T1",
       "T2",
       "T3",
       "T4",
       "T5",
       "T6",
       "T7",
       "T8",
       "T9",
       "T10",
       "T11",
       "T12",
       "T13",
       "T14",
       "T15",
       "T16",
       "T17",
       "T18",
       "T19",
       "T20",
       "T21",
       "T22",
       "T23",
       "T24",
       "T25",
       "T26",
       "T27",
       "T28",
       "T29",
       "T30"
      ]
     },
     {
      "text": "The largest payment shown was 179,481,999.99 Yuan from 070-1004286F0 to 0131808-80CEC81D0 by Cheque.",
      "transaction_ids": [
       "T30"
      ]
     }
    ],
    "pattern": "distribution",
    "recommendation": "ask_for_information",
    "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
    "open_questions": [
     "Who owns this account, and is this activity normal for them?",
     "What is the relationship with the counterparties?"
    ],
    "drafted_by": "template"
   },
   "checks": [
    [],
    []
   ],
   "outcome": {
    "laundering": false,
    "laundering_transactions": []
   }
  }
 ]
};
