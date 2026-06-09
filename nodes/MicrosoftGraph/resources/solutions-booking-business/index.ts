import type { INodeProperties } from 'n8n-workflow';

export const solutionsBookingBusinessDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					]
				}
			},
			"options": [
				{
					"name": "Solutions List Booking Businesses",
					"value": "Solutions List Booking Businesses",
					"action": "List bookingBusinesses",
					"description": "Get a collection of bookingBusiness objects that has been created for the tenant. This operation returns only the **id** and **displayName** of each Microsoft Bookings business in the collection. For performance considerations, it does not return other properties. You can get the other properties of a Bookings business by specifying its **id** in a GET operation.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/solutions/bookingBusinesses"
						}
					}
				},
				{
					"name": "Solutions Create Booking Businesses",
					"value": "Solutions Create Booking Businesses",
					"action": "Create bookingBusiness",
					"description": "Create a new Microsoft Bookings business in a tenant. This is the first step in setting up a Bookings business where you must specify the business display name. You can include other information such as business address, web site address, and scheduling policy, or set that information later by updating the **bookingBusiness**.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/solutions/bookingBusinesses"
						}
					}
				},
				{
					"name": "Solutions Delete Booking Businesses",
					"value": "Solutions Delete Booking Businesses",
					"action": "Delete navigation property bookingBusinesses for solutions",
					"description": "Delete navigation property bookingBusinesses for solutions",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Get Booking Businesses",
					"value": "Solutions Get Booking Businesses",
					"action": "Get bookingBusinesses from solutions",
					"description": "Get bookingBusinesses from solutions",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Update Booking Businesses",
					"value": "Solutions Update Booking Businesses",
					"action": "Update the navigation property bookingBusinesses in solutions",
					"description": "Update the navigation property bookingBusinesses in solutions",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses List Appointments",
					"value": "Solutions Booking Businesses List Appointments",
					"action": "List appointments",
					"description": "Get a list of bookingAppointment objects for the specified bookingBusiness.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/appointments"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Create Appointments",
					"value": "Solutions Booking Businesses Create Appointments",
					"action": "Create bookingAppointment",
					"description": "Create a new bookingAppointment for the specified bookingBusiness.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/appointments"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Delete Appointments",
					"value": "Solutions Booking Businesses Delete Appointments",
					"action": "Delete navigation property appointments for solutions",
					"description": "Delete navigation property appointments for solutions",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/appointments/{{$parameter[\"bookingAppointment-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Get Appointments",
					"value": "Solutions Booking Businesses Get Appointments",
					"action": "Get appointments from solutions",
					"description": "All the appointments of this business. Read-only. Nullable.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/appointments/{{$parameter[\"bookingAppointment-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Update Appointments",
					"value": "Solutions Booking Businesses Update Appointments",
					"action": "Update the navigation property appointments in solutions",
					"description": "Update the navigation property appointments in solutions",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/appointments/{{$parameter[\"bookingAppointment-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses List Calendar View",
					"value": "Solutions Booking Businesses List Calendar View",
					"action": "List business calendarView",
					"description": "Get the collection of bookingAppointment objects for a bookingBusiness that occurs in the specified date range.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/calendarView"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Create Calendar View",
					"value": "Solutions Booking Businesses Create Calendar View",
					"action": "Create new navigation property to calendarView for solutions",
					"description": "Create new navigation property to calendarView for solutions",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/calendarView"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Delete Calendar View",
					"value": "Solutions Booking Businesses Delete Calendar View",
					"action": "Delete navigation property calendarView for solutions",
					"description": "Delete navigation property calendarView for solutions",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/calendarView/{{$parameter[\"bookingAppointment-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Get Calendar View",
					"value": "Solutions Booking Businesses Get Calendar View",
					"action": "Get calendarView from solutions",
					"description": "The set of appointments of this business in a specified date range. Read-only. Nullable.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/calendarView/{{$parameter[\"bookingAppointment-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Update Calendar View",
					"value": "Solutions Booking Businesses Update Calendar View",
					"action": "Update the navigation property calendarView in solutions",
					"description": "Update the navigation property calendarView in solutions",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/calendarView/{{$parameter[\"bookingAppointment-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses List Custom Questions",
					"value": "Solutions Booking Businesses List Custom Questions",
					"action": "List customQuestions",
					"description": "Get the bookingCustomQuestion resources associated with a bookingBusiness.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/customQuestions"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Create Custom Questions",
					"value": "Solutions Booking Businesses Create Custom Questions",
					"action": "Create bookingCustomQuestion",
					"description": "Create a new bookingCustomQuestion object.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/customQuestions"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Delete Custom Questions",
					"value": "Solutions Booking Businesses Delete Custom Questions",
					"action": "Delete navigation property customQuestions for solutions",
					"description": "Delete navigation property customQuestions for solutions",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/customQuestions/{{$parameter[\"bookingCustomQuestion-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Get Custom Questions",
					"value": "Solutions Booking Businesses Get Custom Questions",
					"action": "Get customQuestions from solutions",
					"description": "All the custom questions of this business. Read-only. Nullable.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/customQuestions/{{$parameter[\"bookingCustomQuestion-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Update Custom Questions",
					"value": "Solutions Booking Businesses Update Custom Questions",
					"action": "Update the navigation property customQuestions in solutions",
					"description": "Update the navigation property customQuestions in solutions",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/customQuestions/{{$parameter[\"bookingCustomQuestion-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses List Customers",
					"value": "Solutions Booking Businesses List Customers",
					"action": "List customers",
					"description": "Get a list of bookingCustomer objects of a business.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/customers"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Create Customers",
					"value": "Solutions Booking Businesses Create Customers",
					"action": "Create bookingCustomer",
					"description": "Create a new bookingCustomer object.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/customers"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Delete Customers",
					"value": "Solutions Booking Businesses Delete Customers",
					"action": "Delete navigation property customers for solutions",
					"description": "Delete navigation property customers for solutions",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/customers/{{$parameter[\"bookingCustomerBase-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Get Customers",
					"value": "Solutions Booking Businesses Get Customers",
					"action": "Get customers from solutions",
					"description": "All the customers of this business. Read-only. Nullable.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/customers/{{$parameter[\"bookingCustomerBase-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Update Customers",
					"value": "Solutions Booking Businesses Update Customers",
					"action": "Update the navigation property customers in solutions",
					"description": "Update the navigation property customers in solutions",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/customers/{{$parameter[\"bookingCustomerBase-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses List Services",
					"value": "Solutions Booking Businesses List Services",
					"action": "List services",
					"description": "Get a list of bookingService objects in the specified bookingBusiness.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/services"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Create Services",
					"value": "Solutions Booking Businesses Create Services",
					"action": "Create bookingService",
					"description": "Create a new bookingService for the specified bookingBusiness.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/services"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Delete Services",
					"value": "Solutions Booking Businesses Delete Services",
					"action": "Delete navigation property services for solutions",
					"description": "Delete navigation property services for solutions",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/services/{{$parameter[\"bookingService-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Get Services",
					"value": "Solutions Booking Businesses Get Services",
					"action": "Get services from solutions",
					"description": "All the services offered by this business. Read-only. Nullable.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/services/{{$parameter[\"bookingService-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Update Services",
					"value": "Solutions Booking Businesses Update Services",
					"action": "Update the navigation property services in solutions",
					"description": "Update the navigation property services in solutions",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/services/{{$parameter[\"bookingService-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses List Staff Members",
					"value": "Solutions Booking Businesses List Staff Members",
					"action": "List staffMembers",
					"description": "Get a list of bookingStaffMember objects in the specified bookingBusiness.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/staffMembers"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Create Staff Members",
					"value": "Solutions Booking Businesses Create Staff Members",
					"action": "Create bookingStaffMember",
					"description": "Create a new bookingStaffMember in the specified bookingBusiness.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/staffMembers"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Delete Staff Members",
					"value": "Solutions Booking Businesses Delete Staff Members",
					"action": "Delete navigation property staffMembers for solutions",
					"description": "Delete navigation property staffMembers for solutions",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/staffMembers/{{$parameter[\"bookingStaffMemberBase-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Get Staff Members",
					"value": "Solutions Booking Businesses Get Staff Members",
					"action": "Get staffMembers from solutions",
					"description": "All the staff members that provide services in this business. Read-only. Nullable.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/staffMembers/{{$parameter[\"bookingStaffMemberBase-id\"]}}"
						}
					}
				},
				{
					"name": "Solutions Booking Businesses Update Staff Members",
					"value": "Solutions Booking Businesses Update Staff Members",
					"action": "Update the navigation property staffMembers in solutions",
					"description": "Update the navigation property staffMembers in solutions",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/solutions/bookingBusinesses/{{$parameter[\"bookingBusiness-id\"]}}/staffMembers/{{$parameter[\"bookingStaffMemberBase-id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /solutions/bookingBusinesses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions List Booking Businesses"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions List Booking Businesses"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions List Booking Businesses"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions List Booking Businesses"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions List Booking Businesses"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions List Booking Businesses"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions List Booking Businesses"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions List Booking Businesses"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions List Booking Businesses"
					]
				}
			}
		},
		{
			"displayName": "POST /solutions/bookingBusinesses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Create Booking Businesses"
					]
				}
			}
		},
		{
			"displayName": "POST /solutions/bookingBusinesses<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Create Booking Businesses"
					]
				}
			}
		},
		{
			"displayName": "DELETE /solutions/bookingBusinesses/{bookingBusiness-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Delete Booking Businesses"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Delete Booking Businesses"
					]
				}
			}
		},
		{
			"displayName": "GET /solutions/bookingBusinesses/{bookingBusiness-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Get Booking Businesses"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Get Booking Businesses"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Get Booking Businesses"
					]
				}
			}
		},
		{
			"displayName": "PATCH /solutions/bookingBusinesses/{bookingBusiness-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Update Booking Businesses"
					]
				}
			}
		},
		{
			"displayName": "PATCH /solutions/bookingBusinesses/{bookingBusiness-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Update Booking Businesses"
					]
				}
			}
		},
		{
			"displayName": "GET /solutions/bookingBusinesses/{bookingBusiness-id}/appointments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Appointments"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Appointments"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Appointments"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Appointments"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Appointments"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Appointments"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Appointments"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Appointments"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Appointments"
					]
				}
			}
		},
		{
			"displayName": "POST /solutions/bookingBusinesses/{bookingBusiness-id}/appointments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Create Appointments"
					]
				}
			}
		},
		{
			"displayName": "POST /solutions/bookingBusinesses/{bookingBusiness-id}/appointments<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Create Appointments"
					]
				}
			}
		},
		{
			"displayName": "DELETE /solutions/bookingBusinesses/{bookingBusiness-id}/appointments/{bookingAppointment-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Delete Appointments"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Delete Appointments"
					]
				}
			}
		},
		{
			"displayName": "GET /solutions/bookingBusinesses/{bookingBusiness-id}/appointments/{bookingAppointment-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Get Appointments"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Get Appointments"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Get Appointments"
					]
				}
			}
		},
		{
			"displayName": "PATCH /solutions/bookingBusinesses/{bookingBusiness-id}/appointments/{bookingAppointment-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Update Appointments"
					]
				}
			}
		},
		{
			"displayName": "PATCH /solutions/bookingBusinesses/{bookingBusiness-id}/appointments/{bookingAppointment-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Update Appointments"
					]
				}
			}
		},
		{
			"displayName": "GET /solutions/bookingBusinesses/{bookingBusiness-id}/calendarView",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Calendar View"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Calendar View"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Calendar View"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Calendar View"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Calendar View"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Calendar View"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Calendar View"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Calendar View"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Calendar View"
					]
				}
			}
		},
		{
			"displayName": "POST /solutions/bookingBusinesses/{bookingBusiness-id}/calendarView",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Create Calendar View"
					]
				}
			}
		},
		{
			"displayName": "POST /solutions/bookingBusinesses/{bookingBusiness-id}/calendarView<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Create Calendar View"
					]
				}
			}
		},
		{
			"displayName": "DELETE /solutions/bookingBusinesses/{bookingBusiness-id}/calendarView/{bookingAppointment-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Delete Calendar View"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Delete Calendar View"
					]
				}
			}
		},
		{
			"displayName": "GET /solutions/bookingBusinesses/{bookingBusiness-id}/calendarView/{bookingAppointment-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Get Calendar View"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Get Calendar View"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Get Calendar View"
					]
				}
			}
		},
		{
			"displayName": "PATCH /solutions/bookingBusinesses/{bookingBusiness-id}/calendarView/{bookingAppointment-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Update Calendar View"
					]
				}
			}
		},
		{
			"displayName": "PATCH /solutions/bookingBusinesses/{bookingBusiness-id}/calendarView/{bookingAppointment-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Update Calendar View"
					]
				}
			}
		},
		{
			"displayName": "GET /solutions/bookingBusinesses/{bookingBusiness-id}/customQuestions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Custom Questions"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Custom Questions"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Custom Questions"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Custom Questions"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Custom Questions"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Custom Questions"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Custom Questions"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Custom Questions"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Custom Questions"
					]
				}
			}
		},
		{
			"displayName": "POST /solutions/bookingBusinesses/{bookingBusiness-id}/customQuestions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Create Custom Questions"
					]
				}
			}
		},
		{
			"displayName": "POST /solutions/bookingBusinesses/{bookingBusiness-id}/customQuestions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Create Custom Questions"
					]
				}
			}
		},
		{
			"displayName": "DELETE /solutions/bookingBusinesses/{bookingBusiness-id}/customQuestions/{bookingCustomQuestion-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Delete Custom Questions"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Delete Custom Questions"
					]
				}
			}
		},
		{
			"displayName": "GET /solutions/bookingBusinesses/{bookingBusiness-id}/customQuestions/{bookingCustomQuestion-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Get Custom Questions"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Get Custom Questions"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Get Custom Questions"
					]
				}
			}
		},
		{
			"displayName": "PATCH /solutions/bookingBusinesses/{bookingBusiness-id}/customQuestions/{bookingCustomQuestion-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Update Custom Questions"
					]
				}
			}
		},
		{
			"displayName": "PATCH /solutions/bookingBusinesses/{bookingBusiness-id}/customQuestions/{bookingCustomQuestion-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Update Custom Questions"
					]
				}
			}
		},
		{
			"displayName": "GET /solutions/bookingBusinesses/{bookingBusiness-id}/customers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Customers"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Customers"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Customers"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Customers"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Customers"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Customers"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Customers"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Customers"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Customers"
					]
				}
			}
		},
		{
			"displayName": "POST /solutions/bookingBusinesses/{bookingBusiness-id}/customers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Create Customers"
					]
				}
			}
		},
		{
			"displayName": "POST /solutions/bookingBusinesses/{bookingBusiness-id}/customers<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Create Customers"
					]
				}
			}
		},
		{
			"displayName": "DELETE /solutions/bookingBusinesses/{bookingBusiness-id}/customers/{bookingCustomerBase-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Delete Customers"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Delete Customers"
					]
				}
			}
		},
		{
			"displayName": "GET /solutions/bookingBusinesses/{bookingBusiness-id}/customers/{bookingCustomerBase-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Get Customers"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Get Customers"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Get Customers"
					]
				}
			}
		},
		{
			"displayName": "PATCH /solutions/bookingBusinesses/{bookingBusiness-id}/customers/{bookingCustomerBase-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Update Customers"
					]
				}
			}
		},
		{
			"displayName": "PATCH /solutions/bookingBusinesses/{bookingBusiness-id}/customers/{bookingCustomerBase-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Update Customers"
					]
				}
			}
		},
		{
			"displayName": "GET /solutions/bookingBusinesses/{bookingBusiness-id}/services",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Services"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Services"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Services"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Services"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Services"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Services"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Services"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Services"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Services"
					]
				}
			}
		},
		{
			"displayName": "POST /solutions/bookingBusinesses/{bookingBusiness-id}/services",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Create Services"
					]
				}
			}
		},
		{
			"displayName": "POST /solutions/bookingBusinesses/{bookingBusiness-id}/services<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Create Services"
					]
				}
			}
		},
		{
			"displayName": "DELETE /solutions/bookingBusinesses/{bookingBusiness-id}/services/{bookingService-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Delete Services"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Delete Services"
					]
				}
			}
		},
		{
			"displayName": "GET /solutions/bookingBusinesses/{bookingBusiness-id}/services/{bookingService-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Get Services"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Get Services"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Get Services"
					]
				}
			}
		},
		{
			"displayName": "PATCH /solutions/bookingBusinesses/{bookingBusiness-id}/services/{bookingService-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Update Services"
					]
				}
			}
		},
		{
			"displayName": "PATCH /solutions/bookingBusinesses/{bookingBusiness-id}/services/{bookingService-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Update Services"
					]
				}
			}
		},
		{
			"displayName": "GET /solutions/bookingBusinesses/{bookingBusiness-id}/staffMembers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Staff Members"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Staff Members"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Staff Members"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Staff Members"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Staff Members"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Staff Members"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Staff Members"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Staff Members"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses List Staff Members"
					]
				}
			}
		},
		{
			"displayName": "POST /solutions/bookingBusinesses/{bookingBusiness-id}/staffMembers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Create Staff Members"
					]
				}
			}
		},
		{
			"displayName": "POST /solutions/bookingBusinesses/{bookingBusiness-id}/staffMembers<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Create Staff Members"
					]
				}
			}
		},
		{
			"displayName": "DELETE /solutions/bookingBusinesses/{bookingBusiness-id}/staffMembers/{bookingStaffMemberBase-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Delete Staff Members"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Delete Staff Members"
					]
				}
			}
		},
		{
			"displayName": "GET /solutions/bookingBusinesses/{bookingBusiness-id}/staffMembers/{bookingStaffMemberBase-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Get Staff Members"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Get Staff Members"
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
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Get Staff Members"
					]
				}
			}
		},
		{
			"displayName": "PATCH /solutions/bookingBusinesses/{bookingBusiness-id}/staffMembers/{bookingStaffMemberBase-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Update Staff Members"
					]
				}
			}
		},
		{
			"displayName": "PATCH /solutions/bookingBusinesses/{bookingBusiness-id}/staffMembers/{bookingStaffMemberBase-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Solutions Booking Business"
					],
					"operation": [
						"Solutions Booking Businesses Update Staff Members"
					]
				}
			}
		},
];
