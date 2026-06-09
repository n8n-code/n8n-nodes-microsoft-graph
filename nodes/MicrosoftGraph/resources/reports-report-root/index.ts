import type { INodeProperties } from 'n8n-workflow';

export const reportsReportRootDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Reports Report Root"
					]
				}
			},
			"options": [
				{
					"name": "Reports Report Root Get Report Root",
					"value": "Reports Report Root Get Report Root",
					"action": "Get reports",
					"description": "Get reports",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/reports"
						}
					}
				},
				{
					"name": "Reports Report Root Update Report Root",
					"value": "Reports Report Root Update Report Root",
					"action": "Update reports",
					"description": "Update reports",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/reports"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /reports",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reports Report Root"
					],
					"operation": [
						"Reports Report Root Get Report Root"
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
						"Reports Report Root"
					],
					"operation": [
						"Reports Report Root Get Report Root"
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
						"Reports Report Root"
					],
					"operation": [
						"Reports Report Root Get Report Root"
					]
				}
			}
		},
		{
			"displayName": "PATCH /reports",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reports Report Root"
					],
					"operation": [
						"Reports Report Root Update Report Root"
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
						"Reports Report Root"
					],
					"operation": [
						"Reports Report Root Update Report Root"
					]
				}
			}
		},
		{
			"displayName": "Daily Print Usage By Printer",
			"name": "dailyPrintUsageByPrinter",
			"type": "json",
			"default": "[\n  {\n    \"@odata.type\": \"#microsoft.graph.printUsageByPrinter\"\n  }\n]",
			"routing": {
				"send": {
					"property": "dailyPrintUsageByPrinter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports Report Root"
					],
					"operation": [
						"Reports Report Root Update Report Root"
					]
				}
			}
		},
		{
			"displayName": "Daily Print Usage By User",
			"name": "dailyPrintUsageByUser",
			"type": "json",
			"default": "[\n  {\n    \"@odata.type\": \"#microsoft.graph.printUsageByUser\"\n  }\n]",
			"routing": {
				"send": {
					"property": "dailyPrintUsageByUser",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports Report Root"
					],
					"operation": [
						"Reports Report Root Update Report Root"
					]
				}
			}
		},
		{
			"displayName": "Monthly Print Usage By Printer",
			"name": "monthlyPrintUsageByPrinter",
			"type": "json",
			"default": "[\n  {\n    \"@odata.type\": \"#microsoft.graph.printUsageByPrinter\"\n  }\n]",
			"routing": {
				"send": {
					"property": "monthlyPrintUsageByPrinter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports Report Root"
					],
					"operation": [
						"Reports Report Root Update Report Root"
					]
				}
			}
		},
		{
			"displayName": "Monthly Print Usage By User",
			"name": "monthlyPrintUsageByUser",
			"type": "json",
			"default": "[\n  {\n    \"@odata.type\": \"#microsoft.graph.printUsageByUser\"\n  }\n]",
			"routing": {
				"send": {
					"property": "monthlyPrintUsageByUser",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports Report Root"
					],
					"operation": [
						"Reports Report Root Update Report Root"
					]
				}
			}
		},
		{
			"displayName": "Security",
			"name": "security",
			"type": "string",
			"default": {},
			"routing": {
				"send": {
					"property": "security",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports Report Root"
					],
					"operation": [
						"Reports Report Root Update Report Root"
					]
				}
			}
		},
];
