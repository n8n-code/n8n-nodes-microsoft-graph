import type { INodeProperties } from 'n8n-workflow';

export const complianceComplianceDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Compliance Compliance"
					]
				}
			},
			"options": [
				{
					"name": "Compliance Compliance Get Compliance",
					"value": "Compliance Compliance Get Compliance",
					"action": "Get compliance",
					"description": "Get compliance",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/compliance"
						}
					}
				},
				{
					"name": "Compliance Compliance Update Compliance",
					"value": "Compliance Compliance Update Compliance",
					"action": "Update compliance",
					"description": "Update compliance",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/compliance"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /compliance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Compliance Compliance"
					],
					"operation": [
						"Compliance Compliance Get Compliance"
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
						"Compliance Compliance"
					],
					"operation": [
						"Compliance Compliance Get Compliance"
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
						"Compliance Compliance"
					],
					"operation": [
						"Compliance Compliance Get Compliance"
					]
				}
			}
		},
		{
			"displayName": "PATCH /compliance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Compliance Compliance"
					],
					"operation": [
						"Compliance Compliance Update Compliance"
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
						"Compliance Compliance"
					],
					"operation": [
						"Compliance Compliance Update Compliance"
					]
				}
			}
		},
];
