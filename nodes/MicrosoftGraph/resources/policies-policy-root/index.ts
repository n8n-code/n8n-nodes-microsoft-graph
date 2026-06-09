import type { INodeProperties } from 'n8n-workflow';

export const policiesPolicyRootDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Policy Root"
					]
				}
			},
			"options": [
				{
					"name": "Policies Policy Root Get Policy Root",
					"value": "Policies Policy Root Get Policy Root",
					"action": "Get policies",
					"description": "Get policies",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/policies"
						}
					}
				},
				{
					"name": "Policies Policy Root Update Policy Root",
					"value": "Policies Policy Root Update Policy Root",
					"action": "Update policies",
					"description": "Update policies",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/policies"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /policies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Policy Root"
					],
					"operation": [
						"Policies Policy Root Get Policy Root"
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
						"Policies Policy Root"
					],
					"operation": [
						"Policies Policy Root Get Policy Root"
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
						"Policies Policy Root"
					],
					"operation": [
						"Policies Policy Root Get Policy Root"
					]
				}
			}
		},
		{
			"displayName": "PATCH /policies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Policy Root"
					],
					"operation": [
						"Policies Policy Root Update Policy Root"
					]
				}
			}
		},
		{
			"displayName": "PATCH /policies<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Policy Root"
					],
					"operation": [
						"Policies Policy Root Update Policy Root"
					]
				}
			}
		},
];
