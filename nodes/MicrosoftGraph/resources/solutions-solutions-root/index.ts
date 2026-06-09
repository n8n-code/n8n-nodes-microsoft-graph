import type { INodeProperties } from 'n8n-workflow';

export const solutionsSolutionsRootDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Solutions Root"
					]
				}
			},
			"options": [
				{
					"name": "Solutions Solutions Root Get Solutions Root",
					"value": "Solutions Solutions Root Get Solutions Root",
					"action": "Get solutions",
					"description": "Get solutions",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/solutions"
						}
					}
				},
				{
					"name": "Solutions Solutions Root Update Solutions Root",
					"value": "Solutions Solutions Root Update Solutions Root",
					"action": "Update solutions",
					"description": "Update solutions",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/solutions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /solutions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Solutions Root"
					],
					"operation": [
						"Solutions Solutions Root Get Solutions Root"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Solutions Root"
					],
					"operation": [
						"Solutions Solutions Root Get Solutions Root"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Solutions Root"
					],
					"operation": [
						"Solutions Solutions Root Get Solutions Root"
					]
				}
			}
		},
		{
			"displayName": "PATCH /solutions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Solutions Root"
					],
					"operation": [
						"Solutions Solutions Root Update Solutions Root"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Odata Type",
			"name": "@odata-type",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "@odata.type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Solutions Root"
					],
					"operation": [
						"Solutions Solutions Root Update Solutions Root"
					]
				}
			}
		},
		{
			"displayName": "Booking Businesses",
			"name": "bookingBusinesses",
			"type": "json",
			"default": "[\n  {\n    \"address\": {},\n    \"appointments\": [\n      {\n        \"customers\": [\n          {}\n        ],\n        \"endDateTime\": {},\n        \"reminders\": [\n          {}\n        ],\n        \"serviceLocation\": {\n          \"address\": {},\n          \"coordinates\": {}\n        },\n        \"staffMemberIds\": [\n          null\n        ],\n        \"startDateTime\": {}\n      }\n    ],\n    \"businessHours\": [\n      {\n        \"timeSlots\": [\n          {}\n        ]\n      }\n    ],\n    \"calendarView\": [\n      {}\n    ],\n    \"customQuestions\": [\n      {\n        \"answerOptions\": [\n          null\n        ]\n      }\n    ],\n    \"customers\": [\n      {}\n    ],\n    \"schedulingPolicy\": {},\n    \"services\": [\n      {\n        \"customQuestions\": [\n          {}\n        ],\n        \"defaultLocation\": {},\n        \"defaultPriceType\": {},\n        \"defaultReminders\": [\n          {}\n        ],\n        \"schedulingPolicy\": {},\n        \"staffMemberIds\": [\n          null\n        ]\n      }\n    ],\n    \"staffMembers\": [\n      {}\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "bookingBusinesses",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Solutions Root"
					],
					"operation": [
						"Solutions Solutions Root Update Solutions Root"
					]
				}
			}
		},
		{
			"displayName": "Booking Currencies",
			"name": "bookingCurrencies",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "bookingCurrencies",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Solutions Root"
					],
					"operation": [
						"Solutions Solutions Root Update Solutions Root"
					]
				}
			}
		},
];
