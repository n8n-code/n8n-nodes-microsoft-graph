import type { INodeProperties } from 'n8n-workflow';

export const meOfficeGraphInsightsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					]
				}
			},
			"options": [
				{
					"name": "Me Delete Insights",
					"value": "Me Delete Insights",
					"action": "Delete navigation property insights for me",
					"description": "Delete navigation property insights for me",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/me/insights"
						}
					}
				},
				{
					"name": "Me Get Insights",
					"value": "Me Get Insights",
					"action": "Get insights from me",
					"description": "Get insights from me",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/insights"
						}
					}
				},
				{
					"name": "Me Update Insights",
					"value": "Me Update Insights",
					"action": "Update the navigation property insights in me",
					"description": "Update the navigation property insights in me",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/me/insights"
						}
					}
				},
				{
					"name": "Me Insights List Shared",
					"value": "Me Insights List Shared",
					"action": "Get shared from me",
					"description": "Calculated relationship identifying documents shared with or by the user. This includes URLs, file attachments, and reference attachments to OneDrive for Business and SharePoint files found in Outlook messages and meetings. This also includes URLs and reference attachments to Teams conversations. Ordered by recency of share.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/insights/shared"
						}
					}
				},
				{
					"name": "Me Insights Create Shared",
					"value": "Me Insights Create Shared",
					"action": "Create new navigation property to shared for me",
					"description": "Create new navigation property to shared for me",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/me/insights/shared"
						}
					}
				},
				{
					"name": "Me Insights Delete Shared",
					"value": "Me Insights Delete Shared",
					"action": "Delete navigation property shared for me",
					"description": "Delete navigation property shared for me",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/me/insights/shared/{{$parameter[\"sharedInsight-id\"]}}"
						}
					}
				},
				{
					"name": "Me Insights Get Shared",
					"value": "Me Insights Get Shared",
					"action": "Get shared from me",
					"description": "Calculated relationship identifying documents shared with or by the user. This includes URLs, file attachments, and reference attachments to OneDrive for Business and SharePoint files found in Outlook messages and meetings. This also includes URLs and reference attachments to Teams conversations. Ordered by recency of share.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/insights/shared/{{$parameter[\"sharedInsight-id\"]}}"
						}
					}
				},
				{
					"name": "Me Insights Update Shared",
					"value": "Me Insights Update Shared",
					"action": "Update the navigation property shared in me",
					"description": "Update the navigation property shared in me",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/me/insights/shared/{{$parameter[\"sharedInsight-id\"]}}"
						}
					}
				},
				{
					"name": "Me Insights Shared Get Last Shared Method",
					"value": "Me Insights Shared Get Last Shared Method",
					"action": "Get lastSharedMethod from me",
					"description": "Get lastSharedMethod from me",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/insights/shared/{{$parameter[\"sharedInsight-id\"]}}/lastSharedMethod"
						}
					}
				},
				{
					"name": "Me Insights Shared Get Resource",
					"value": "Me Insights Shared Get Resource",
					"action": "Get resource from me",
					"description": "Used for navigating to the item that was shared. For file attachments, the type is fileAttachment. For linked attachments, the type is driveItem.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/insights/shared/{{$parameter[\"sharedInsight-id\"]}}/resource"
						}
					}
				},
				{
					"name": "Me Insights List Trending",
					"value": "Me Insights List Trending",
					"action": "Get trending from me",
					"description": "Calculated relationship identifying documents trending around a user. Trending documents are calculated based on activity of the user's closest network of people and include files stored in OneDrive for Business and SharePoint. Trending insights help the user to discover potentially useful content that the user has access to, but has never viewed before.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/insights/trending"
						}
					}
				},
				{
					"name": "Me Insights Create Trending",
					"value": "Me Insights Create Trending",
					"action": "Create new navigation property to trending for me",
					"description": "Create new navigation property to trending for me",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/me/insights/trending"
						}
					}
				},
				{
					"name": "Me Insights Delete Trending",
					"value": "Me Insights Delete Trending",
					"action": "Delete navigation property trending for me",
					"description": "Delete navigation property trending for me",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/me/insights/trending/{{$parameter[\"trending-id\"]}}"
						}
					}
				},
				{
					"name": "Me Insights Get Trending",
					"value": "Me Insights Get Trending",
					"action": "Get trending from me",
					"description": "Calculated relationship identifying documents trending around a user. Trending documents are calculated based on activity of the user's closest network of people and include files stored in OneDrive for Business and SharePoint. Trending insights help the user to discover potentially useful content that the user has access to, but has never viewed before.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/insights/trending/{{$parameter[\"trending-id\"]}}"
						}
					}
				},
				{
					"name": "Me Insights Update Trending",
					"value": "Me Insights Update Trending",
					"action": "Update the navigation property trending in me",
					"description": "Update the navigation property trending in me",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/me/insights/trending/{{$parameter[\"trending-id\"]}}"
						}
					}
				},
				{
					"name": "Me Insights Trending Get Resource",
					"value": "Me Insights Trending Get Resource",
					"action": "Get resource from me",
					"description": "Used for navigating to the trending document.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/insights/trending/{{$parameter[\"trending-id\"]}}/resource"
						}
					}
				},
				{
					"name": "Me Insights List Used",
					"value": "Me Insights List Used",
					"action": "List used",
					"description": "Calculate and list the documents that a user has viewed or modified.  For the signed-in user:\n- This method includes documents that the user has modified; see example 1. \n- Using an `$orderby` query parameter on the **lastAccessedDateTime** property returns the most recently viewed documents that the user might or might not not have modified; see example 2. For other users, this method includes only documents that the user has modified.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/insights/used"
						}
					}
				},
				{
					"name": "Me Insights Create Used",
					"value": "Me Insights Create Used",
					"action": "Create new navigation property to used for me",
					"description": "Create new navigation property to used for me",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/me/insights/used"
						}
					}
				},
				{
					"name": "Me Insights Delete Used",
					"value": "Me Insights Delete Used",
					"action": "Delete navigation property used for me",
					"description": "Delete navigation property used for me",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/me/insights/used/{{$parameter[\"usedInsight-id\"]}}"
						}
					}
				},
				{
					"name": "Me Insights Get Used",
					"value": "Me Insights Get Used",
					"action": "Get used from me",
					"description": "Calculated relationship identifying the latest documents viewed or modified by a user, including OneDrive for Business and SharePoint documents, ranked by recency of use.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/insights/used/{{$parameter[\"usedInsight-id\"]}}"
						}
					}
				},
				{
					"name": "Me Insights Update Used",
					"value": "Me Insights Update Used",
					"action": "Update the navigation property used in me",
					"description": "Update the navigation property used in me",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/me/insights/used/{{$parameter[\"usedInsight-id\"]}}"
						}
					}
				},
				{
					"name": "Me Insights Used Get Resource",
					"value": "Me Insights Used Get Resource",
					"action": "Get resource from me",
					"description": "Used for navigating to the item that was used. For file attachments, the type is fileAttachment. For linked attachments, the type is driveItem.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/insights/used/{{$parameter[\"usedInsight-id\"]}}/resource"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /me/insights",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Delete Insights"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Delete Insights"
					]
				}
			}
		},
		{
			"displayName": "GET /me/insights",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Get Insights"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Get Insights"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Get Insights"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/insights",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Update Insights"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/insights<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Update Insights"
					]
				}
			}
		},
		{
			"displayName": "GET /me/insights/shared",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Shared"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Shared"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Shared"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Shared"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Shared"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Shared"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Shared"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Shared"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Shared"
					]
				}
			}
		},
		{
			"displayName": "POST /me/insights/shared",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Create Shared"
					]
				}
			}
		},
		{
			"displayName": "POST /me/insights/shared<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Create Shared"
					]
				}
			}
		},
		{
			"displayName": "DELETE /me/insights/shared/{sharedInsight-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Delete Shared"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Delete Shared"
					]
				}
			}
		},
		{
			"displayName": "GET /me/insights/shared/{sharedInsight-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Get Shared"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Get Shared"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Get Shared"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/insights/shared/{sharedInsight-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Update Shared"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/insights/shared/{sharedInsight-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Update Shared"
					]
				}
			}
		},
		{
			"displayName": "GET /me/insights/shared/{sharedInsight-id}/lastSharedMethod",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Shared Get Last Shared Method"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Shared Get Last Shared Method"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Shared Get Last Shared Method"
					]
				}
			}
		},
		{
			"displayName": "GET /me/insights/shared/{sharedInsight-id}/resource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Shared Get Resource"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Shared Get Resource"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Shared Get Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /me/insights/trending",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Trending"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Trending"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Trending"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Trending"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Trending"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Trending"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Trending"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Trending"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Trending"
					]
				}
			}
		},
		{
			"displayName": "POST /me/insights/trending",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Create Trending"
					]
				}
			}
		},
		{
			"displayName": "POST /me/insights/trending<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Create Trending"
					]
				}
			}
		},
		{
			"displayName": "DELETE /me/insights/trending/{trending-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Delete Trending"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Delete Trending"
					]
				}
			}
		},
		{
			"displayName": "GET /me/insights/trending/{trending-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Get Trending"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Get Trending"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Get Trending"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/insights/trending/{trending-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Update Trending"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/insights/trending/{trending-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Update Trending"
					]
				}
			}
		},
		{
			"displayName": "GET /me/insights/trending/{trending-id}/resource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Trending Get Resource"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Trending Get Resource"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Trending Get Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /me/insights/used",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Used"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Used"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Used"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Used"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Used"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Used"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Used"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Used"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights List Used"
					]
				}
			}
		},
		{
			"displayName": "POST /me/insights/used",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Create Used"
					]
				}
			}
		},
		{
			"displayName": "POST /me/insights/used<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Create Used"
					]
				}
			}
		},
		{
			"displayName": "DELETE /me/insights/used/{usedInsight-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Delete Used"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Delete Used"
					]
				}
			}
		},
		{
			"displayName": "GET /me/insights/used/{usedInsight-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Get Used"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Get Used"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Get Used"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/insights/used/{usedInsight-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Update Used"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/insights/used/{usedInsight-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Update Used"
					]
				}
			}
		},
		{
			"displayName": "GET /me/insights/used/{usedInsight-id}/resource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Used Get Resource"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Used Get Resource"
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
						"Me Office Graph Insights"
					],
					"operation": [
						"Me Insights Used Get Resource"
					]
				}
			}
		},
];
