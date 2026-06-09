import type { INodeProperties } from 'n8n-workflow';

export const identityGovernanceFunctionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					]
				}
			},
			"options": [
				{
					"name": "Identity Governance Access Reviews Definitions Filter By Current User",
					"value": "Identity Governance Access Reviews Definitions Filter By Current User",
					"action": "Invoke function filterByCurrentUser",
					"description": "Invoke function filterByCurrentUser",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/accessReviews/definitions/microsoft.graph.filterByCurrentUser(on='{{$parameter[\"on\"]}}')"
						}
					}
				},
				{
					"name": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Filter By Current User",
					"value": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Filter By Current User",
					"action": "Invoke function filterByCurrentUser",
					"description": "Invoke function filterByCurrentUser",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/accessReviews/definitions/{{$parameter[\"accessReviewScheduleDefinition-id\"]}}/instances/microsoft.graph.filterByCurrentUser(on='{{$parameter[\"on\"]}}')"
						}
					}
				},
				{
					"name": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Decisions Filter By Current User",
					"value": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Decisions Filter By Current User",
					"action": "Invoke function filterByCurrentUser",
					"description": "Invoke function filterByCurrentUser",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/accessReviews/definitions/{{$parameter[\"accessReviewScheduleDefinition-id\"]}}/instances/{{$parameter[\"accessReviewInstance-id\"]}}/decisions/microsoft.graph.filterByCurrentUser(on='{{$parameter[\"on\"]}}')"
						}
					}
				},
				{
					"name": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Filter By Current User",
					"value": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Filter By Current User",
					"action": "Invoke function filterByCurrentUser",
					"description": "Invoke function filterByCurrentUser",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/accessReviews/definitions/{{$parameter[\"accessReviewScheduleDefinition-id\"]}}/instances/{{$parameter[\"accessReviewInstance-id\"]}}/stages/microsoft.graph.filterByCurrentUser(on='{{$parameter[\"on\"]}}')"
						}
					}
				},
				{
					"name": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Access Review Stage Decisions Filter By Current User",
					"value": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Access Review Stage Decisions Filter By Current User",
					"action": "Invoke function filterByCurrentUser",
					"description": "Invoke function filterByCurrentUser",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/accessReviews/definitions/{{$parameter[\"accessReviewScheduleDefinition-id\"]}}/instances/{{$parameter[\"accessReviewInstance-id\"]}}/stages/{{$parameter[\"accessReviewStage-id\"]}}/decisions/microsoft.graph.filterByCurrentUser(on='{{$parameter[\"on\"]}}')"
						}
					}
				},
				{
					"name": "Identity Governance App Consent App Consent Requests Filter By Current User",
					"value": "Identity Governance App Consent App Consent Requests Filter By Current User",
					"action": "Invoke function filterByCurrentUser",
					"description": "Invoke function filterByCurrentUser",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/appConsent/appConsentRequests/microsoft.graph.filterByCurrentUser(on='{{$parameter[\"on\"]}}')"
						}
					}
				},
				{
					"name": "Identity Governance App Consent App Consent Requests App Consent Request User Consent Requests Filter By Current User",
					"value": "Identity Governance App Consent App Consent Requests App Consent Request User Consent Requests Filter By Current User",
					"action": "Invoke function filterByCurrentUser",
					"description": "Invoke function filterByCurrentUser",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/appConsent/appConsentRequests/{{$parameter[\"appConsentRequest-id\"]}}/userConsentRequests/microsoft.graph.filterByCurrentUser(on='{{$parameter[\"on\"]}}')"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Package Assignment Approvals Filter By Current User",
					"value": "Identity Governance Entitlement Management Access Package Assignment Approvals Filter By Current User",
					"action": "Invoke function filterByCurrentUser",
					"description": "Invoke function filterByCurrentUser",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/microsoft.graph.filterByCurrentUser(on='{{$parameter[\"on\"]}}')"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Filter By Current User",
					"value": "Identity Governance Entitlement Management Access Packages Filter By Current User",
					"action": "Invoke function filterByCurrentUser",
					"description": "Invoke function filterByCurrentUser",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/microsoft.graph.filterByCurrentUser(on='{{$parameter[\"on\"]}}')"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignment Requests Filter By Current User",
					"value": "Identity Governance Entitlement Management Assignment Requests Filter By Current User",
					"action": "Invoke function filterByCurrentUser",
					"description": "Invoke function filterByCurrentUser",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignmentRequests/microsoft.graph.filterByCurrentUser(on='{{$parameter[\"on\"]}}')"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignments Additional Access",
					"value": "Identity Governance Entitlement Management Assignments Additional Access",
					"action": "Invoke function additionalAccess",
					"description": "Invoke function additionalAccess",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignments/microsoft.graph.additionalAccess()"
						}
					}
				},
				{
					"name": "GET Identity Governance Entitlement Management Assignments Microsoft Graph Additional Access Access Package Id Access Package Id Incompatible Access Package Id Incompatible Access Package Id",
					"value": "GET Identity Governance Entitlement Management Assignments Microsoft Graph Additional Access Access Package Id Access Package Id Incompatible Access Package Id Incompatible Access Package Id",
					"action": "Invoke function additionalAccess",
					"description": "Invoke function additionalAccess",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignments/microsoft.graph.additionalAccess(accessPackageId='{{$parameter[\"accessPackageId\"]}}',incompatibleAccessPackageId='{{$parameter[\"incompatibleAccessPackageId\"]}}')"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignments Filter By Current User",
					"value": "Identity Governance Entitlement Management Assignments Filter By Current User",
					"action": "Invoke function filterByCurrentUser",
					"description": "Invoke function filterByCurrentUser",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignments/microsoft.graph.filterByCurrentUser(on='{{$parameter[\"on\"]}}')"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Package Catalog Access Packages Filter By Current User",
					"value": "Identity Governance Entitlement Management Catalogs Access Package Catalog Access Packages Filter By Current User",
					"action": "Invoke function filterByCurrentUser",
					"description": "Invoke function filterByCurrentUser",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/microsoft.graph.filterByCurrentUser(on='{{$parameter[\"on\"]}}')"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /identityGovernance/accessReviews/definitions/microsoft.graph.filterByCurrentUser(on='{on}')",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "On",
			"name": "on",
			"required": true,
			"description": "Usage: on='{on}'",
			"default": "reviewer",
			"type": "options",
			"options": [
				{
					"name": "Reviewer",
					"value": "reviewer"
				},
				{
					"name": "Unknown Future Value",
					"value": "unknownFutureValue"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/microsoft.graph.filterByCurrentUser(on='{on}')",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "On",
			"name": "on",
			"required": true,
			"description": "Usage: on='{on}'",
			"default": "reviewer",
			"type": "options",
			"options": [
				{
					"name": "Reviewer",
					"value": "reviewer"
				},
				{
					"name": "Unknown Future Value",
					"value": "unknownFutureValue"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/decisions/microsoft.graph.filterByCurrentUser(on='{on}')",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Decisions Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "On",
			"name": "on",
			"required": true,
			"description": "Usage: on='{on}'",
			"default": "reviewer",
			"type": "options",
			"options": [
				{
					"name": "Reviewer",
					"value": "reviewer"
				},
				{
					"name": "Unknown Future Value",
					"value": "unknownFutureValue"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Decisions Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Decisions Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Decisions Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Decisions Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Decisions Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Decisions Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Decisions Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Decisions Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/stages/microsoft.graph.filterByCurrentUser(on='{on}')",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "On",
			"name": "on",
			"required": true,
			"description": "Usage: on='{on}'",
			"default": "reviewer",
			"type": "options",
			"options": [
				{
					"name": "Reviewer",
					"value": "reviewer"
				},
				{
					"name": "Unknown Future Value",
					"value": "unknownFutureValue"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/stages/{accessReviewStage-id}/decisions/microsoft.graph.filterByCurrentUser(on='{on}')",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Access Review Stage Decisions Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "On",
			"name": "on",
			"required": true,
			"description": "Usage: on='{on}'",
			"default": "reviewer",
			"type": "options",
			"options": [
				{
					"name": "Reviewer",
					"value": "reviewer"
				},
				{
					"name": "Unknown Future Value",
					"value": "unknownFutureValue"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Access Review Stage Decisions Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Access Review Stage Decisions Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Access Review Stage Decisions Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Access Review Stage Decisions Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Access Review Stage Decisions Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Access Review Stage Decisions Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Access Review Stage Decisions Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Access Review Stage Decisions Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/appConsent/appConsentRequests/microsoft.graph.filterByCurrentUser(on='{on}')",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance App Consent App Consent Requests Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "On",
			"name": "on",
			"required": true,
			"description": "Usage: on='{on}'",
			"default": "reviewer",
			"type": "options",
			"options": [
				{
					"name": "Reviewer",
					"value": "reviewer"
				},
				{
					"name": "Unknown Future Value",
					"value": "unknownFutureValue"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance App Consent App Consent Requests Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance App Consent App Consent Requests Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance App Consent App Consent Requests Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance App Consent App Consent Requests Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance App Consent App Consent Requests Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance App Consent App Consent Requests Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance App Consent App Consent Requests Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance App Consent App Consent Requests Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/appConsent/appConsentRequests/{appConsentRequest-id}/userConsentRequests/microsoft.graph.filterByCurrentUser(on='{on}')",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance App Consent App Consent Requests App Consent Request User Consent Requests Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "On",
			"name": "on",
			"required": true,
			"description": "Usage: on='{on}'",
			"default": "reviewer",
			"type": "options",
			"options": [
				{
					"name": "Reviewer",
					"value": "reviewer"
				},
				{
					"name": "Unknown Future Value",
					"value": "unknownFutureValue"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance App Consent App Consent Requests App Consent Request User Consent Requests Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance App Consent App Consent Requests App Consent Request User Consent Requests Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance App Consent App Consent Requests App Consent Request User Consent Requests Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance App Consent App Consent Requests App Consent Request User Consent Requests Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance App Consent App Consent Requests App Consent Request User Consent Requests Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance App Consent App Consent Requests App Consent Request User Consent Requests Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance App Consent App Consent Requests App Consent Request User Consent Requests Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance App Consent App Consent Requests App Consent Request User Consent Requests Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/microsoft.graph.filterByCurrentUser(on='{on}')",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "On",
			"name": "on",
			"required": true,
			"description": "Usage: on='{on}'",
			"default": "target",
			"type": "options",
			"options": [
				{
					"name": "Target",
					"value": "target"
				},
				{
					"name": "Created By",
					"value": "createdBy"
				},
				{
					"name": "Approver",
					"value": "approver"
				},
				{
					"name": "Unknown Future Value",
					"value": "unknownFutureValue"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackages/microsoft.graph.filterByCurrentUser(on='{on}')",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "On",
			"name": "on",
			"required": true,
			"description": "Usage: on='{on}'",
			"default": "allowedRequestor",
			"type": "options",
			"options": [
				{
					"name": "Allowed Requestor",
					"value": "allowedRequestor"
				},
				{
					"name": "Unknown Future Value",
					"value": "unknownFutureValue"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignmentRequests/microsoft.graph.filterByCurrentUser(on='{on}')",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "On",
			"name": "on",
			"required": true,
			"description": "Usage: on='{on}'",
			"default": "target",
			"type": "options",
			"options": [
				{
					"name": "Target",
					"value": "target"
				},
				{
					"name": "Created By",
					"value": "createdBy"
				},
				{
					"name": "Approver",
					"value": "approver"
				},
				{
					"name": "Unknown Future Value",
					"value": "unknownFutureValue"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignments/microsoft.graph.additionalAccess()",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Additional Access"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Additional Access"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Additional Access"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Additional Access"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Additional Access"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Additional Access"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Additional Access"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Additional Access"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignments/microsoft.graph.additionalAccess(accessPackageId='{accessPackageId}',incompatibleAccessPackageId='{incompatibleAccessPackageId}')",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"GET Identity Governance Entitlement Management Assignments Microsoft Graph Additional Access Access Package Id Access Package Id Incompatible Access Package Id Incompatible Access Package Id"
					]
				}
			}
		},
		{
			"displayName": "Access Package Id",
			"name": "accessPackageId",
			"required": true,
			"description": "Usage: accessPackageId='{accessPackageId}'",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"GET Identity Governance Entitlement Management Assignments Microsoft Graph Additional Access Access Package Id Access Package Id Incompatible Access Package Id Incompatible Access Package Id"
					]
				}
			}
		},
		{
			"displayName": "Incompatible Access Package Id",
			"name": "incompatibleAccessPackageId",
			"required": true,
			"description": "Usage: incompatibleAccessPackageId='{incompatibleAccessPackageId}'",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"GET Identity Governance Entitlement Management Assignments Microsoft Graph Additional Access Access Package Id Access Package Id Incompatible Access Package Id Incompatible Access Package Id"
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
						"Identity Governance Functions"
					],
					"operation": [
						"GET Identity Governance Entitlement Management Assignments Microsoft Graph Additional Access Access Package Id Access Package Id Incompatible Access Package Id Incompatible Access Package Id"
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
						"Identity Governance Functions"
					],
					"operation": [
						"GET Identity Governance Entitlement Management Assignments Microsoft Graph Additional Access Access Package Id Access Package Id Incompatible Access Package Id Incompatible Access Package Id"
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
						"Identity Governance Functions"
					],
					"operation": [
						"GET Identity Governance Entitlement Management Assignments Microsoft Graph Additional Access Access Package Id Access Package Id Incompatible Access Package Id Incompatible Access Package Id"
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
						"Identity Governance Functions"
					],
					"operation": [
						"GET Identity Governance Entitlement Management Assignments Microsoft Graph Additional Access Access Package Id Access Package Id Incompatible Access Package Id Incompatible Access Package Id"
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
						"Identity Governance Functions"
					],
					"operation": [
						"GET Identity Governance Entitlement Management Assignments Microsoft Graph Additional Access Access Package Id Access Package Id Incompatible Access Package Id Incompatible Access Package Id"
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
						"Identity Governance Functions"
					],
					"operation": [
						"GET Identity Governance Entitlement Management Assignments Microsoft Graph Additional Access Access Package Id Access Package Id Incompatible Access Package Id Incompatible Access Package Id"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"GET Identity Governance Entitlement Management Assignments Microsoft Graph Additional Access Access Package Id Access Package Id Incompatible Access Package Id Incompatible Access Package Id"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignments/microsoft.graph.filterByCurrentUser(on='{on}')",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "On",
			"name": "on",
			"required": true,
			"description": "Usage: on='{on}'",
			"default": "target",
			"type": "options",
			"options": [
				{
					"name": "Target",
					"value": "target"
				},
				{
					"name": "Created By",
					"value": "createdBy"
				},
				{
					"name": "Unknown Future Value",
					"value": "unknownFutureValue"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/microsoft.graph.filterByCurrentUser(on='{on}')",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Package Catalog Access Packages Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "On",
			"name": "on",
			"required": true,
			"description": "Usage: on='{on}'",
			"default": "allowedRequestor",
			"type": "options",
			"options": [
				{
					"name": "Allowed Requestor",
					"value": "allowedRequestor"
				},
				{
					"name": "Unknown Future Value",
					"value": "unknownFutureValue"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Package Catalog Access Packages Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Package Catalog Access Packages Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Package Catalog Access Packages Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Package Catalog Access Packages Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Package Catalog Access Packages Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Package Catalog Access Packages Filter By Current User"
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
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Package Catalog Access Packages Filter By Current User"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Functions"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Package Catalog Access Packages Filter By Current User"
					]
				}
			}
		},
];
