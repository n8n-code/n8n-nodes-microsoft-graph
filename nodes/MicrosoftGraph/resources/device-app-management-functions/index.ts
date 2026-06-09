import type { INodeProperties } from 'n8n-workflow';

export const deviceAppManagementFunctionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Functions"
					]
				}
			},
			"options": [
				{
					"name": "Device App Management Managed App Registrations Get User Ids With Flagged App Registration",
					"value": "Device App Management Managed App Registrations Get User Ids With Flagged App Registration",
					"action": "Invoke function getUserIdsWithFlaggedAppRegistration",
					"description": "Invoke function getUserIdsWithFlaggedAppRegistration",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/deviceAppManagement/managedAppRegistrations/microsoft.graph.getUserIdsWithFlaggedAppRegistration()"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /deviceAppManagement/managedAppRegistrations/microsoft.graph.getUserIdsWithFlaggedAppRegistration()",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Functions"
					],
					"operation": [
						"Device App Management Managed App Registrations Get User Ids With Flagged App Registration"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Functions"
					],
					"operation": [
						"Device App Management Managed App Registrations Get User Ids With Flagged App Registration"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Functions"
					],
					"operation": [
						"Device App Management Managed App Registrations Get User Ids With Flagged App Registration"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Functions"
					],
					"operation": [
						"Device App Management Managed App Registrations Get User Ids With Flagged App Registration"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Functions"
					],
					"operation": [
						"Device App Management Managed App Registrations Get User Ids With Flagged App Registration"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Device App Management Functions"
					],
					"operation": [
						"Device App Management Managed App Registrations Get User Ids With Flagged App Registration"
					]
				}
			}
		},
];
