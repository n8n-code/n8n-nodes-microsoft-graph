import type { INodeProperties } from 'n8n-workflow';

export const communicationsOnlineMeetingDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					]
				}
			},
			"options": [
				{
					"name": "Communications List Online Meetings",
					"value": "Communications List Online Meetings",
					"action": "Get onlineMeeting",
					"description": "Retrieve the properties and relationships of an onlineMeeting object. For example, you can: Teams live event attendee report is an online meeting artifact. For details, see Online meeting artifacts and permissions.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/communications/onlineMeetings"
						}
					}
				},
				{
					"name": "Communications Create Online Meetings",
					"value": "Communications Create Online Meetings",
					"action": "Create new navigation property to onlineMeetings for communications",
					"description": "Create new navigation property to onlineMeetings for communications",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/communications/onlineMeetings"
						}
					}
				},
				{
					"name": "Communications Delete Online Meetings",
					"value": "Communications Delete Online Meetings",
					"action": "Delete navigation property onlineMeetings for communications",
					"description": "Delete navigation property onlineMeetings for communications",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/communications/onlineMeetings/{{$parameter[\"onlineMeeting-id\"]}}"
						}
					}
				},
				{
					"name": "Communications Get Online Meetings",
					"value": "Communications Get Online Meetings",
					"action": "Get onlineMeetings from communications",
					"description": "Get onlineMeetings from communications",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/communications/onlineMeetings/{{$parameter[\"onlineMeeting-id\"]}}"
						}
					}
				},
				{
					"name": "Communications Update Online Meetings",
					"value": "Communications Update Online Meetings",
					"action": "Update the navigation property onlineMeetings in communications",
					"description": "Update the navigation property onlineMeetings in communications",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/communications/onlineMeetings/{{$parameter[\"onlineMeeting-id\"]}}"
						}
					}
				},
				{
					"name": "Communications Online Meetings List Attendance Reports",
					"value": "Communications Online Meetings List Attendance Reports",
					"action": "List meetingAttendanceReports",
					"description": "Get a list of meetingAttendanceReport objects for an onlineMeeting. Each time an online meeting ends, an attendance report is generated for that session.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/communications/onlineMeetings/{{$parameter[\"onlineMeeting-id\"]}}/attendanceReports"
						}
					}
				},
				{
					"name": "Communications Online Meetings Create Attendance Reports",
					"value": "Communications Online Meetings Create Attendance Reports",
					"action": "Create new navigation property to attendanceReports for communications",
					"description": "Create new navigation property to attendanceReports for communications",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/communications/onlineMeetings/{{$parameter[\"onlineMeeting-id\"]}}/attendanceReports"
						}
					}
				},
				{
					"name": "Communications Online Meetings Delete Attendance Reports",
					"value": "Communications Online Meetings Delete Attendance Reports",
					"action": "Delete navigation property attendanceReports for communications",
					"description": "Delete navigation property attendanceReports for communications",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/communications/onlineMeetings/{{$parameter[\"onlineMeeting-id\"]}}/attendanceReports/{{$parameter[\"meetingAttendanceReport-id\"]}}"
						}
					}
				},
				{
					"name": "Communications Online Meetings Get Attendance Reports",
					"value": "Communications Online Meetings Get Attendance Reports",
					"action": "Get attendanceReports from communications",
					"description": "The attendance reports of an online meeting. Read-only.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/communications/onlineMeetings/{{$parameter[\"onlineMeeting-id\"]}}/attendanceReports/{{$parameter[\"meetingAttendanceReport-id\"]}}"
						}
					}
				},
				{
					"name": "Communications Online Meetings Update Attendance Reports",
					"value": "Communications Online Meetings Update Attendance Reports",
					"action": "Update the navigation property attendanceReports in communications",
					"description": "Update the navigation property attendanceReports in communications",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/communications/onlineMeetings/{{$parameter[\"onlineMeeting-id\"]}}/attendanceReports/{{$parameter[\"meetingAttendanceReport-id\"]}}"
						}
					}
				},
				{
					"name": "Communications Online Meetings Attendance Reports List Attendance Records",
					"value": "Communications Online Meetings Attendance Reports List Attendance Records",
					"action": "List attendanceRecords",
					"description": "Get a list of attendanceRecord objects and their properties.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/communications/onlineMeetings/{{$parameter[\"onlineMeeting-id\"]}}/attendanceReports/{{$parameter[\"meetingAttendanceReport-id\"]}}/attendanceRecords"
						}
					}
				},
				{
					"name": "Communications Online Meetings Attendance Reports Create Attendance Records",
					"value": "Communications Online Meetings Attendance Reports Create Attendance Records",
					"action": "Create new navigation property to attendanceRecords for communications",
					"description": "Create new navigation property to attendanceRecords for communications",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/communications/onlineMeetings/{{$parameter[\"onlineMeeting-id\"]}}/attendanceReports/{{$parameter[\"meetingAttendanceReport-id\"]}}/attendanceRecords"
						}
					}
				},
				{
					"name": "Communications Online Meetings Attendance Reports Delete Attendance Records",
					"value": "Communications Online Meetings Attendance Reports Delete Attendance Records",
					"action": "Delete navigation property attendanceRecords for communications",
					"description": "Delete navigation property attendanceRecords for communications",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/communications/onlineMeetings/{{$parameter[\"onlineMeeting-id\"]}}/attendanceReports/{{$parameter[\"meetingAttendanceReport-id\"]}}/attendanceRecords/{{$parameter[\"attendanceRecord-id\"]}}"
						}
					}
				},
				{
					"name": "Communications Online Meetings Attendance Reports Get Attendance Records",
					"value": "Communications Online Meetings Attendance Reports Get Attendance Records",
					"action": "Get attendanceRecords from communications",
					"description": "List of attendance records of an attendance report. Read-only.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/communications/onlineMeetings/{{$parameter[\"onlineMeeting-id\"]}}/attendanceReports/{{$parameter[\"meetingAttendanceReport-id\"]}}/attendanceRecords/{{$parameter[\"attendanceRecord-id\"]}}"
						}
					}
				},
				{
					"name": "Communications Online Meetings Attendance Reports Update Attendance Records",
					"value": "Communications Online Meetings Attendance Reports Update Attendance Records",
					"action": "Update the navigation property attendanceRecords in communications",
					"description": "Update the navigation property attendanceRecords in communications",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/communications/onlineMeetings/{{$parameter[\"onlineMeeting-id\"]}}/attendanceReports/{{$parameter[\"meetingAttendanceReport-id\"]}}/attendanceRecords/{{$parameter[\"attendanceRecord-id\"]}}"
						}
					}
				},
				{
					"name": "Communications Get Online Meetings Attendee Report",
					"value": "Communications Get Online Meetings Attendee Report",
					"action": "Get attendeeReport for the navigation property onlineMeetings from communications",
					"description": "The content stream of the attendee report of a Microsoft Teams live event. Read-only.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/communications/onlineMeetings/{{$parameter[\"onlineMeeting-id\"]}}/attendeeReport"
						}
					}
				},
				{
					"name": "Communications Update Online Meetings Attendee Report",
					"value": "Communications Update Online Meetings Attendee Report",
					"action": "Update attendeeReport for the navigation property onlineMeetings in communications",
					"description": "The content stream of the attendee report of a Microsoft Teams live event. Read-only.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/communications/onlineMeetings/{{$parameter[\"onlineMeeting-id\"]}}/attendeeReport"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /communications/onlineMeetings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications List Online Meetings"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications List Online Meetings"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications List Online Meetings"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications List Online Meetings"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications List Online Meetings"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications List Online Meetings"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications List Online Meetings"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications List Online Meetings"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications List Online Meetings"
					]
				}
			}
		},
		{
			"displayName": "POST /communications/onlineMeetings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Create Online Meetings"
					]
				}
			}
		},
		{
			"displayName": "POST /communications/onlineMeetings<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Create Online Meetings"
					]
				}
			}
		},
		{
			"displayName": "DELETE /communications/onlineMeetings/{onlineMeeting-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Delete Online Meetings"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Delete Online Meetings"
					]
				}
			}
		},
		{
			"displayName": "GET /communications/onlineMeetings/{onlineMeeting-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Get Online Meetings"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Get Online Meetings"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Get Online Meetings"
					]
				}
			}
		},
		{
			"displayName": "PATCH /communications/onlineMeetings/{onlineMeeting-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Update Online Meetings"
					]
				}
			}
		},
		{
			"displayName": "PATCH /communications/onlineMeetings/{onlineMeeting-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Update Online Meetings"
					]
				}
			}
		},
		{
			"displayName": "GET /communications/onlineMeetings/{onlineMeeting-id}/attendanceReports",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings List Attendance Reports"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings List Attendance Reports"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings List Attendance Reports"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings List Attendance Reports"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings List Attendance Reports"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings List Attendance Reports"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings List Attendance Reports"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings List Attendance Reports"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings List Attendance Reports"
					]
				}
			}
		},
		{
			"displayName": "POST /communications/onlineMeetings/{onlineMeeting-id}/attendanceReports",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Create Attendance Reports"
					]
				}
			}
		},
		{
			"displayName": "POST /communications/onlineMeetings/{onlineMeeting-id}/attendanceReports<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Create Attendance Reports"
					]
				}
			}
		},
		{
			"displayName": "DELETE /communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Delete Attendance Reports"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Delete Attendance Reports"
					]
				}
			}
		},
		{
			"displayName": "GET /communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Get Attendance Reports"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Get Attendance Reports"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Get Attendance Reports"
					]
				}
			}
		},
		{
			"displayName": "PATCH /communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Update Attendance Reports"
					]
				}
			}
		},
		{
			"displayName": "PATCH /communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Update Attendance Reports"
					]
				}
			}
		},
		{
			"displayName": "GET /communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}/attendanceRecords",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Attendance Reports List Attendance Records"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Attendance Reports List Attendance Records"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Attendance Reports List Attendance Records"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Attendance Reports List Attendance Records"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Attendance Reports List Attendance Records"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Attendance Reports List Attendance Records"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Attendance Reports List Attendance Records"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Attendance Reports List Attendance Records"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Attendance Reports List Attendance Records"
					]
				}
			}
		},
		{
			"displayName": "POST /communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}/attendanceRecords",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Attendance Reports Create Attendance Records"
					]
				}
			}
		},
		{
			"displayName": "POST /communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}/attendanceRecords<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Attendance Reports Create Attendance Records"
					]
				}
			}
		},
		{
			"displayName": "DELETE /communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}/attendanceRecords/{attendanceRecord-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Attendance Reports Delete Attendance Records"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Attendance Reports Delete Attendance Records"
					]
				}
			}
		},
		{
			"displayName": "GET /communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}/attendanceRecords/{attendanceRecord-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Attendance Reports Get Attendance Records"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Attendance Reports Get Attendance Records"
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
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Attendance Reports Get Attendance Records"
					]
				}
			}
		},
		{
			"displayName": "PATCH /communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}/attendanceRecords/{attendanceRecord-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Attendance Reports Update Attendance Records"
					]
				}
			}
		},
		{
			"displayName": "PATCH /communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}/attendanceRecords/{attendanceRecord-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Online Meetings Attendance Reports Update Attendance Records"
					]
				}
			}
		},
		{
			"displayName": "GET /communications/onlineMeetings/{onlineMeeting-id}/attendeeReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Get Online Meetings Attendee Report"
					]
				}
			}
		},
		{
			"displayName": "PUT /communications/onlineMeetings/{onlineMeeting-id}/attendeeReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Update Online Meetings Attendee Report"
					]
				}
			}
		},
		{
			"displayName": "PUT /communications/onlineMeetings/{onlineMeeting-id}/attendeeReport<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Communications Online Meeting"
					],
					"operation": [
						"Communications Update Online Meetings Attendee Report"
					]
				}
			}
		},
];
