import type { INodeProperties } from 'n8n-workflow';

export const usersOfficeGraphInsightsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					]
				}
			},
			"options": [
				{
					"name": "Users Delete Insights",
					"value": "Users Delete Insights",
					"action": "Delete navigation property insights for users",
					"description": "Delete navigation property insights for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights"
						}
					}
				},
				{
					"name": "Users Get Insights",
					"value": "Users Get Insights",
					"action": "Get insights from users",
					"description": "Get insights from users",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights"
						}
					}
				},
				{
					"name": "Users Update Insights",
					"value": "Users Update Insights",
					"action": "Update the navigation property insights in users",
					"description": "Update the navigation property insights in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights"
						}
					}
				},
				{
					"name": "Users Insights List Shared",
					"value": "Users Insights List Shared",
					"action": "Get shared from users",
					"description": "Calculated relationship identifying documents shared with or by the user. This includes URLs, file attachments, and reference attachments to OneDrive for Business and SharePoint files found in Outlook messages and meetings. This also includes URLs and reference attachments to Teams conversations. Ordered by recency of share.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/shared"
						}
					}
				},
				{
					"name": "Users Insights Create Shared",
					"value": "Users Insights Create Shared",
					"action": "Create new navigation property to shared for users",
					"description": "Create new navigation property to shared for users",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/shared"
						}
					}
				},
				{
					"name": "Users Insights Delete Shared",
					"value": "Users Insights Delete Shared",
					"action": "Delete navigation property shared for users",
					"description": "Delete navigation property shared for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/shared/{{$parameter[\"sharedInsight-id\"]}}"
						}
					}
				},
				{
					"name": "Users Insights Get Shared",
					"value": "Users Insights Get Shared",
					"action": "Get shared from users",
					"description": "Calculated relationship identifying documents shared with or by the user. This includes URLs, file attachments, and reference attachments to OneDrive for Business and SharePoint files found in Outlook messages and meetings. This also includes URLs and reference attachments to Teams conversations. Ordered by recency of share.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/shared/{{$parameter[\"sharedInsight-id\"]}}"
						}
					}
				},
				{
					"name": "Users Insights Update Shared",
					"value": "Users Insights Update Shared",
					"action": "Update the navigation property shared in users",
					"description": "Update the navigation property shared in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/shared/{{$parameter[\"sharedInsight-id\"]}}"
						}
					}
				},
				{
					"name": "Users Insights Shared Get Last Shared Method",
					"value": "Users Insights Shared Get Last Shared Method",
					"action": "Get lastSharedMethod from users",
					"description": "Get lastSharedMethod from users",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/shared/{{$parameter[\"sharedInsight-id\"]}}/lastSharedMethod"
						}
					}
				},
				{
					"name": "Users Insights Shared Get Resource",
					"value": "Users Insights Shared Get Resource",
					"action": "Get resource from users",
					"description": "Used for navigating to the item that was shared. For file attachments, the type is fileAttachment. For linked attachments, the type is driveItem.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/shared/{{$parameter[\"sharedInsight-id\"]}}/resource"
						}
					}
				},
				{
					"name": "Users Insights List Trending",
					"value": "Users Insights List Trending",
					"action": "Get trending from users",
					"description": "Calculated relationship identifying documents trending around a user. Trending documents are calculated based on activity of the user's closest network of people and include files stored in OneDrive for Business and SharePoint. Trending insights help the user to discover potentially useful content that the user has access to, but has never viewed before.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/trending"
						}
					}
				},
				{
					"name": "Users Insights Create Trending",
					"value": "Users Insights Create Trending",
					"action": "Create new navigation property to trending for users",
					"description": "Create new navigation property to trending for users",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/trending"
						}
					}
				},
				{
					"name": "Users Insights Delete Trending",
					"value": "Users Insights Delete Trending",
					"action": "Delete navigation property trending for users",
					"description": "Delete navigation property trending for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/trending/{{$parameter[\"trending-id\"]}}"
						}
					}
				},
				{
					"name": "Users Insights Get Trending",
					"value": "Users Insights Get Trending",
					"action": "Get trending from users",
					"description": "Calculated relationship identifying documents trending around a user. Trending documents are calculated based on activity of the user's closest network of people and include files stored in OneDrive for Business and SharePoint. Trending insights help the user to discover potentially useful content that the user has access to, but has never viewed before.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/trending/{{$parameter[\"trending-id\"]}}"
						}
					}
				},
				{
					"name": "Users Insights Update Trending",
					"value": "Users Insights Update Trending",
					"action": "Update the navigation property trending in users",
					"description": "Update the navigation property trending in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/trending/{{$parameter[\"trending-id\"]}}"
						}
					}
				},
				{
					"name": "Users Insights Trending Get Resource",
					"value": "Users Insights Trending Get Resource",
					"action": "Get resource from users",
					"description": "Used for navigating to the trending document.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/trending/{{$parameter[\"trending-id\"]}}/resource"
						}
					}
				},
				{
					"name": "Users Insights List Used",
					"value": "Users Insights List Used",
					"action": "List used",
					"description": "Calculate and list the documents that a user has viewed or modified.  For the signed-in user:\n- This method includes documents that the user has modified; see example 1. \n- Using an `$orderby` query parameter on the **lastAccessedDateTime** property returns the most recently viewed documents that the user might or might not not have modified; see example 2. For other users, this method includes only documents that the user has modified.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/used"
						}
					}
				},
				{
					"name": "Users Insights Create Used",
					"value": "Users Insights Create Used",
					"action": "Create new navigation property to used for users",
					"description": "Create new navigation property to used for users",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/used"
						}
					}
				},
				{
					"name": "Users Insights Delete Used",
					"value": "Users Insights Delete Used",
					"action": "Delete navigation property used for users",
					"description": "Delete navigation property used for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/used/{{$parameter[\"usedInsight-id\"]}}"
						}
					}
				},
				{
					"name": "Users Insights Get Used",
					"value": "Users Insights Get Used",
					"action": "Get used from users",
					"description": "Calculated relationship identifying the latest documents viewed or modified by a user, including OneDrive for Business and SharePoint documents, ranked by recency of use.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/used/{{$parameter[\"usedInsight-id\"]}}"
						}
					}
				},
				{
					"name": "Users Insights Update Used",
					"value": "Users Insights Update Used",
					"action": "Update the navigation property used in users",
					"description": "Update the navigation property used in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/used/{{$parameter[\"usedInsight-id\"]}}"
						}
					}
				},
				{
					"name": "Users Insights Used Get Resource",
					"value": "Users Insights Used Get Resource",
					"action": "Get resource from users",
					"description": "Used for navigating to the item that was used. For file attachments, the type is fileAttachment. For linked attachments, the type is driveItem.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/insights/used/{{$parameter[\"usedInsight-id\"]}}/resource"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /users/{user-id}/insights",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Delete Insights"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Delete Insights"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/insights",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Get Insights"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Get Insights"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Get Insights"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/insights",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Update Insights"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/insights<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Update Insights"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/insights/shared",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Shared"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Shared"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Shared"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Shared"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Shared"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Shared"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Shared"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Shared"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Shared"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/insights/shared",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Create Shared"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/insights/shared<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Create Shared"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/insights/shared/{sharedInsight-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Delete Shared"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Delete Shared"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/insights/shared/{sharedInsight-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Get Shared"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Get Shared"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Get Shared"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/insights/shared/{sharedInsight-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Update Shared"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/insights/shared/{sharedInsight-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Update Shared"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/insights/shared/{sharedInsight-id}/lastSharedMethod",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Shared Get Last Shared Method"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Shared Get Last Shared Method"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Shared Get Last Shared Method"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/insights/shared/{sharedInsight-id}/resource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Shared Get Resource"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Shared Get Resource"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Shared Get Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/insights/trending",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Trending"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Trending"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Trending"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Trending"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Trending"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Trending"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Trending"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Trending"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Trending"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/insights/trending",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Create Trending"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/insights/trending<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Create Trending"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/insights/trending/{trending-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Delete Trending"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Delete Trending"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/insights/trending/{trending-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Get Trending"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Get Trending"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Get Trending"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/insights/trending/{trending-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Update Trending"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/insights/trending/{trending-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Update Trending"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/insights/trending/{trending-id}/resource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Trending Get Resource"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Trending Get Resource"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Trending Get Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/insights/used",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Used"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Used"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Used"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Used"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Used"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Used"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Used"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Used"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights List Used"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/insights/used",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Create Used"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/insights/used<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Create Used"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/insights/used/{usedInsight-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Delete Used"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Delete Used"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/insights/used/{usedInsight-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Get Used"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Get Used"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Get Used"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/insights/used/{usedInsight-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Update Used"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/insights/used/{usedInsight-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Update Used"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/insights/used/{usedInsight-id}/resource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Used Get Resource"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Used Get Resource"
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
						"Users Office Graph Insights"
					],
					"operation": [
						"Users Insights Used Get Resource"
					]
				}
			}
		},
];
