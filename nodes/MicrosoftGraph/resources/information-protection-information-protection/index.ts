import type { INodeProperties } from 'n8n-workflow';

export const informationProtectionInformationProtectionDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Information Protection Information Protection"
					]
				}
			},
			"options": [
				{
					"name": "Information Protection Information Protection Get Information Protection",
					"value": "Information Protection Information Protection Get Information Protection",
					"action": "Get informationProtection",
					"description": "Get informationProtection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/informationProtection"
						}
					}
				},
				{
					"name": "Information Protection Information Protection Update Information Protection",
					"value": "Information Protection Information Protection Update Information Protection",
					"action": "Update informationProtection",
					"description": "Update informationProtection",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/informationProtection"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /informationProtection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Information Protection Information Protection"
					],
					"operation": [
						"Information Protection Information Protection Get Information Protection"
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
						"Information Protection Information Protection"
					],
					"operation": [
						"Information Protection Information Protection Get Information Protection"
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
						"Information Protection Information Protection"
					],
					"operation": [
						"Information Protection Information Protection Get Information Protection"
					]
				}
			}
		},
		{
			"displayName": "PATCH /informationProtection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Information Protection Information Protection"
					],
					"operation": [
						"Information Protection Information Protection Update Information Protection"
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
						"Information Protection Information Protection"
					],
					"operation": [
						"Information Protection Information Protection Update Information Protection"
					]
				}
			}
		},
		{
			"displayName": "Bitlocker",
			"name": "bitlocker",
			"type": "string",
			"default": {
				"recoveryKeys": [
					{}
				]
			},
			"routing": {
				"send": {
					"property": "bitlocker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Information Protection Information Protection"
					],
					"operation": [
						"Information Protection Information Protection Update Information Protection"
					]
				}
			}
		},
		{
			"displayName": "Threat Assessment Requests",
			"name": "threatAssessmentRequests",
			"type": "json",
			"default": "[\n  {\n    \"createdBy\": {\n      \"application\": {},\n      \"device\": {},\n      \"user\": {}\n    },\n    \"results\": [\n      {}\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "threatAssessmentRequests",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Information Protection Information Protection"
					],
					"operation": [
						"Information Protection Information Protection Update Information Protection"
					]
				}
			}
		},
];
