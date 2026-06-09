import type { INodeProperties } from 'n8n-workflow';

export const solutionsBookingCurrencyDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Currency"
					]
				}
			},
			"options": [
				{
					"name": "Solutions List Booking Currencies",
					"value": "Solutions List Booking Currencies",
					"action": "List bookingCurrencies",
					"description": "Get a list of bookingCurrency objects available to a Microsoft Bookings business.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/solutions/bookingCurrencies"
						}
					}
				},
				{
					"name": "Solutions Create Booking Currencies",
					"value": "Solutions Create Booking Currencies",
					"action": "Create new navigation property to bookingCurrencies for solutions",
					"description": "Create new navigation property to bookingCurrencies for solutions",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/solutions/bookingCurrencies"
						}
					}
				},
				{
					"name": "Solutions Delete Booking Currencies",
					"value": "Solutions Delete Booking Currencies",
					"action": "Delete navigation property bookingCurrencies for solutions",
					"description": "Delete navigation property bookingCurrencies for solutions",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/solutions/bookingCurrencies/{{$parameter[\"bookingCurrency-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Get Booking Currencies",
					"value": "Solutions Get Booking Currencies",
					"action": "Get bookingCurrencies from solutions",
					"description": "Get bookingCurrencies from solutions",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/solutions/bookingCurrencies/{{$parameter[\"bookingCurrency-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Update Booking Currencies",
					"value": "Solutions Update Booking Currencies",
					"action": "Update the navigation property bookingCurrencies in solutions",
					"description": "Update the navigation property bookingCurrencies in solutions",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/solutions/bookingCurrencies/{{$parameter[\"bookingCurrency-id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /solutions/bookingCurrencies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Currency"
					],
					"operation": [
						"Solutions List Booking Currencies"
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
						"Solutions Booking Currency"
					],
					"operation": [
						"Solutions List Booking Currencies"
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
						"Solutions Booking Currency"
					],
					"operation": [
						"Solutions List Booking Currencies"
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
						"Solutions Booking Currency"
					],
					"operation": [
						"Solutions List Booking Currencies"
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
						"Solutions Booking Currency"
					],
					"operation": [
						"Solutions List Booking Currencies"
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
						"Solutions Booking Currency"
					],
					"operation": [
						"Solutions List Booking Currencies"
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
						"Solutions Booking Currency"
					],
					"operation": [
						"Solutions List Booking Currencies"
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
						"Solutions Booking Currency"
					],
					"operation": [
						"Solutions List Booking Currencies"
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
						"Solutions Booking Currency"
					],
					"operation": [
						"Solutions List Booking Currencies"
					]
				}
			}
		},
		{
			"displayName": "POST /solutions/bookingCurrencies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Currency"
					],
					"operation": [
						"Solutions Create Booking Currencies"
					]
				}
			}
		},
		{
			"displayName": "POST /solutions/bookingCurrencies<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Currency"
					],
					"operation": [
						"Solutions Create Booking Currencies"
					]
				}
			}
		},
		{
			"displayName": "DELETE /solutions/bookingCurrencies/{bookingCurrency-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Currency"
					],
					"operation": [
						"Solutions Delete Booking Currencies"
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
						"Solutions Booking Currency"
					],
					"operation": [
						"Solutions Delete Booking Currencies"
					]
				}
			}
		},
		{
			"displayName": "GET /solutions/bookingCurrencies/{bookingCurrency-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Currency"
					],
					"operation": [
						"Solutions Get Booking Currencies"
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
						"Solutions Booking Currency"
					],
					"operation": [
						"Solutions Get Booking Currencies"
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
						"Solutions Booking Currency"
					],
					"operation": [
						"Solutions Get Booking Currencies"
					]
				}
			}
		},
		{
			"displayName": "PATCH /solutions/bookingCurrencies/{bookingCurrency-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Currency"
					],
					"operation": [
						"Solutions Update Booking Currencies"
					]
				}
			}
		},
		{
			"displayName": "PATCH /solutions/bookingCurrencies/{bookingCurrency-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Currency"
					],
					"operation": [
						"Solutions Update Booking Currencies"
					]
				}
			}
		},
];
