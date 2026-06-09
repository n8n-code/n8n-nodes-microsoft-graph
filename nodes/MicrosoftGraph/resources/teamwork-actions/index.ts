import type { INodeProperties } from 'n8n-workflow';

export const teamworkActionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Teamwork Actions"
					]
				}
			},
			"options": [
				{
					"name": "Teamwork Send Activity Notification To Recipients",
					"value": "Teamwork Send Activity Notification To Recipients",
					"action": "Invoke action sendActivityNotificationToRecipients",
					"description": "Invoke action sendActivityNotificationToRecipients",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teamwork/microsoft.graph.sendActivityNotificationToRecipients"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /teamwork/microsoft.graph.sendActivityNotificationToRecipients",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teamwork Actions"
					],
					"operation": [
						"Teamwork Send Activity Notification To Recipients"
					]
				}
			}
		},
		{
			"displayName": "Activity Type",
			"name": "activityType",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "activityType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teamwork Actions"
					],
					"operation": [
						"Teamwork Send Activity Notification To Recipients"
					]
				}
			}
		},
		{
			"displayName": "Chain ID",
			"name": "chainId",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "chainId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teamwork Actions"
					],
					"operation": [
						"Teamwork Send Activity Notification To Recipients"
					]
				}
			}
		},
		{
			"displayName": "Preview Text",
			"name": "previewText",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "previewText",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teamwork Actions"
					],
					"operation": [
						"Teamwork Send Activity Notification To Recipients"
					]
				}
			}
		},
		{
			"displayName": "Recipients",
			"name": "recipients",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "recipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teamwork Actions"
					],
					"operation": [
						"Teamwork Send Activity Notification To Recipients"
					]
				}
			}
		},
		{
			"displayName": "Teams App ID",
			"name": "teamsAppId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "teamsAppId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teamwork Actions"
					],
					"operation": [
						"Teamwork Send Activity Notification To Recipients"
					]
				}
			}
		},
		{
			"displayName": "Template Parameters",
			"name": "templateParameters",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "templateParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teamwork Actions"
					],
					"operation": [
						"Teamwork Send Activity Notification To Recipients"
					]
				}
			}
		},
		{
			"displayName": "Topic",
			"name": "topic",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "topic",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teamwork Actions"
					],
					"operation": [
						"Teamwork Send Activity Notification To Recipients"
					]
				}
			}
		},
];
