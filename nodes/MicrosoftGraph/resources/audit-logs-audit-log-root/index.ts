import type { INodeProperties } from 'n8n-workflow';

export const auditLogsAuditLogRootDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs Audit Log Root"
					]
				}
			},
			"options": [
				{
					"name": "Audit Logs Audit Log Root Get Audit Log Root",
					"value": "Audit Logs Audit Log Root Get Audit Log Root",
					"action": "Get auditLogs",
					"description": "Get auditLogs",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/auditLogs"
						}
					}
				},
				{
					"name": "Audit Logs Audit Log Root Update Audit Log Root",
					"value": "Audit Logs Audit Log Root Update Audit Log Root",
					"action": "Update auditLogs",
					"description": "Update auditLogs",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/auditLogs"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /auditLogs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs Audit Log Root"
					],
					"operation": [
						"Audit Logs Audit Log Root Get Audit Log Root"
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
						"Audit Logs Audit Log Root"
					],
					"operation": [
						"Audit Logs Audit Log Root Get Audit Log Root"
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
						"Audit Logs Audit Log Root"
					],
					"operation": [
						"Audit Logs Audit Log Root Get Audit Log Root"
					]
				}
			}
		},
		{
			"displayName": "PATCH /auditLogs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs Audit Log Root"
					],
					"operation": [
						"Audit Logs Audit Log Root Update Audit Log Root"
					]
				}
			}
		},
		{
			"displayName": "PATCH /auditLogs<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs Audit Log Root"
					],
					"operation": [
						"Audit Logs Audit Log Root Update Audit Log Root"
					]
				}
			}
		},
];
