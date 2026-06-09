import type { INodeProperties } from 'n8n-workflow';

export const policiesAuthorizationPolicyDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Authorization Policy"
					]
				}
			},
			"options": [
				{
					"name": "Policies Delete Authorization Policy",
					"value": "Policies Delete Authorization Policy",
					"action": "Delete navigation property authorizationPolicy for policies",
					"description": "Delete navigation property authorizationPolicy for policies",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/policies/authorizationPolicy"
						}
					}
				},
				{
					"name": "Policies Get Authorization Policy",
					"value": "Policies Get Authorization Policy",
					"action": "Get authorizationPolicy from policies",
					"description": "The policy that controls Azure AD authorization settings.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/policies/authorizationPolicy"
						}
					}
				},
				{
					"name": "Policies Update Authorization Policy",
					"value": "Policies Update Authorization Policy",
					"action": "Update authorizationPolicy",
					"description": "Update the properties of an authorizationPolicy object.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/policies/authorizationPolicy"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /policies/authorizationPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Authorization Policy"
					],
					"operation": [
						"Policies Delete Authorization Policy"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Authorization Policy"
					],
					"operation": [
						"Policies Delete Authorization Policy"
					]
				}
			}
		},
		{
			"displayName": "GET /policies/authorizationPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Authorization Policy"
					],
					"operation": [
						"Policies Get Authorization Policy"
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
						"Policies Authorization Policy"
					],
					"operation": [
						"Policies Get Authorization Policy"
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
						"Policies Authorization Policy"
					],
					"operation": [
						"Policies Get Authorization Policy"
					]
				}
			}
		},
		{
			"displayName": "PATCH /policies/authorizationPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Authorization Policy"
					],
					"operation": [
						"Policies Update Authorization Policy"
					]
				}
			}
		},
		{
			"displayName": "PATCH /policies/authorizationPolicy<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Authorization Policy"
					],
					"operation": [
						"Policies Update Authorization Policy"
					]
				}
			}
		},
];
