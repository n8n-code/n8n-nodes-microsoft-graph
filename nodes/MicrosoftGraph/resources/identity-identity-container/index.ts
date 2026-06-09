import type { INodeProperties } from 'n8n-workflow';

export const identityIdentityContainerDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Identity Container"
					]
				}
			},
			"options": [
				{
					"name": "Identity Identity Container Get Identity Container",
					"value": "Identity Identity Container Get Identity Container",
					"action": "Get identity",
					"description": "Get identity",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identity"
						}
					}
				},
				{
					"name": "Identity Identity Container Update Identity Container",
					"value": "Identity Identity Container Update Identity Container",
					"action": "Update identity",
					"description": "Update identity",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identity"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /identity",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Identity Container"
					],
					"operation": [
						"Identity Identity Container Get Identity Container"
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
						"Identity Identity Container"
					],
					"operation": [
						"Identity Identity Container Get Identity Container"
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
						"Identity Identity Container"
					],
					"operation": [
						"Identity Identity Container Get Identity Container"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identity",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Identity Container"
					],
					"operation": [
						"Identity Identity Container Update Identity Container"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identity<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Identity Container"
					],
					"operation": [
						"Identity Identity Container Update Identity Container"
					]
				}
			}
		},
];
