var _i=Object.defineProperty;var oi=(de,z,fe)=>z in de?_i(de,z,{enumerable:!0,configurable:!0,writable:!0,value:fe}):de[z]=fe;var Le=(de,z,fe)=>oi(de,typeof z!="symbol"?z+"":z,fe);(function(){"use strict";function de(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var z={exports:{}};(function(i,u){var d=void 0,c=function(N){return d||(d=new Promise(function(T,L){var On,Cn;var I=typeof N<"u"?N:{},g=I.onAbort;I.onAbort=function(e){L(new Error(e)),g&&g(e)},I.postRun=I.postRun||[],I.postRun.push(function(){T(I)}),i=void 0;var o;o||(o=typeof I<"u"?I:{});var b=!!globalThis.window,h=!!globalThis.WorkerGlobalScope,B={SQLITE_ABORT:4,SQLITE_ABORT_ROLLBACK:516,SQLITE_ACCESS_EXISTS:0,SQLITE_ACCESS_READ:2,SQLITE_ACCESS_READWRITE:1,SQLITE_ALTER_TABLE:26,SQLITE_ANALYZE:28,SQLITE_ANY:5,SQLITE_ATTACH:24,SQLITE_AUTH:23,SQLITE_AUTH_USER:279,SQLITE_BLOB:4,SQLITE_BUSY:5,SQLITE_BUSY_RECOVERY:261,SQLITE_BUSY_SNAPSHOT:517,SQLITE_BUSY_TIMEOUT:773,SQLITE_CANTOPEN:14,SQLITE_CANTOPEN_CONVPATH:1038,SQLITE_CANTOPEN_DIRTYWAL:1294,SQLITE_CANTOPEN_FULLPATH:782,SQLITE_CANTOPEN_ISDIR:526,SQLITE_CANTOPEN_NOTEMPDIR:270,SQLITE_CANTOPEN_SYMLINK:1550,SQLITE_CARRAY_BLOB:4,SQLITE_CARRAY_DOUBLE:2,SQLITE_CARRAY_INT32:0,SQLITE_CARRAY_INT64:1,SQLITE_CARRAY_TEXT:3,SQLITE_CHECKPOINT_FULL:1,SQLITE_CHECKPOINT_NOOP:-1,SQLITE_CHECKPOINT_PASSIVE:0,SQLITE_CHECKPOINT_RESTART:2,SQLITE_CHECKPOINT_TRUNCATE:3,SQLITE_CONFIG_COVERING_INDEX_SCAN:20,SQLITE_CONFIG_GETMALLOC:5,SQLITE_CONFIG_GETMUTEX:11,SQLITE_CONFIG_GETPCACHE:15,SQLITE_CONFIG_GETPCACHE2:19,SQLITE_CONFIG_HEAP:8,SQLITE_CONFIG_LOG:16,SQLITE_CONFIG_LOOKASIDE:13,SQLITE_CONFIG_MALLOC:4,SQLITE_CONFIG_MEMDB_MAXSIZE:29,SQLITE_CONFIG_MEMSTATUS:9,SQLITE_CONFIG_MMAP_SIZE:22,SQLITE_CONFIG_MULTITHREAD:2,SQLITE_CONFIG_MUTEX:10,SQLITE_CONFIG_PAGECACHE:7,SQLITE_CONFIG_PCACHE:14,SQLITE_CONFIG_PCACHE2:18,SQLITE_CONFIG_PCACHE_HDRSZ:24,SQLITE_CONFIG_PMASZ:25,SQLITE_CONFIG_ROWID_IN_VIEW:30,SQLITE_CONFIG_SCRATCH:6,SQLITE_CONFIG_SERIALIZED:3,SQLITE_CONFIG_SINGLETHREAD:1,SQLITE_CONFIG_SMALL_MALLOC:27,SQLITE_CONFIG_SORTERREF_SIZE:28,SQLITE_CONFIG_SQLLOG:21,SQLITE_CONFIG_STMTJRNL_SPILL:26,SQLITE_CONFIG_URI:17,SQLITE_CONFIG_WIN32_HEAPSIZE:23,SQLITE_CONSTRAINT:19,SQLITE_CONSTRAINT_CHECK:275,SQLITE_CONSTRAINT_COMMITHOOK:531,SQLITE_CONSTRAINT_DATATYPE:3091,SQLITE_CONSTRAINT_FOREIGNKEY:787,SQLITE_CONSTRAINT_FUNCTION:1043,SQLITE_CONSTRAINT_NOTNULL:1299,SQLITE_CONSTRAINT_PINNED:2835,SQLITE_CONSTRAINT_PRIMARYKEY:1555,SQLITE_CONSTRAINT_ROWID:2579,SQLITE_CONSTRAINT_TRIGGER:1811,SQLITE_CONSTRAINT_UNIQUE:2067,SQLITE_CONSTRAINT_VTAB:2323,SQLITE_COPY:0,SQLITE_CORRUPT:11,SQLITE_CORRUPT_INDEX:779,SQLITE_CORRUPT_SEQUENCE:523,SQLITE_CORRUPT_VTAB:267,SQLITE_CREATE_INDEX:1,SQLITE_CREATE_TABLE:2,SQLITE_CREATE_TEMP_INDEX:3,SQLITE_CREATE_TEMP_TABLE:4,SQLITE_CREATE_TEMP_TRIGGER:5,SQLITE_CREATE_TEMP_VIEW:6,SQLITE_CREATE_TRIGGER:7,SQLITE_CREATE_VIEW:8,SQLITE_CREATE_VTABLE:29,SQLITE_DBCONFIG_DEFENSIVE:1010,SQLITE_DBCONFIG_DQS_DDL:1014,SQLITE_DBCONFIG_DQS_DML:1013,SQLITE_DBCONFIG_ENABLE_ATTACH_CREATE:1020,SQLITE_DBCONFIG_ENABLE_ATTACH_WRITE:1021,SQLITE_DBCONFIG_ENABLE_COMMENTS:1022,SQLITE_DBCONFIG_ENABLE_FKEY:1002,SQLITE_DBCONFIG_ENABLE_FTS3_TOKENIZER:1004,SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION:1005,SQLITE_DBCONFIG_ENABLE_QPSG:1007,SQLITE_DBCONFIG_ENABLE_TRIGGER:1003,SQLITE_DBCONFIG_ENABLE_VIEW:1015,SQLITE_DBCONFIG_FP_DIGITS:1023,SQLITE_DBCONFIG_LEGACY_ALTER_TABLE:1012,SQLITE_DBCONFIG_LEGACY_FILE_FORMAT:1016,SQLITE_DBCONFIG_LOOKASIDE:1001,SQLITE_DBCONFIG_MAINDBNAME:1e3,SQLITE_DBCONFIG_MAX:1023,SQLITE_DBCONFIG_NO_CKPT_ON_CLOSE:1006,SQLITE_DBCONFIG_RESET_DATABASE:1009,SQLITE_DBCONFIG_REVERSE_SCANORDER:1019,SQLITE_DBCONFIG_STMT_SCANSTATUS:1018,SQLITE_DBCONFIG_TRIGGER_EQP:1008,SQLITE_DBCONFIG_TRUSTED_SCHEMA:1017,SQLITE_DBCONFIG_WRITABLE_SCHEMA:1011,SQLITE_DBSTATUS_CACHE_HIT:7,SQLITE_DBSTATUS_CACHE_MISS:8,SQLITE_DBSTATUS_CACHE_SPILL:12,SQLITE_DBSTATUS_CACHE_USED:1,SQLITE_DBSTATUS_CACHE_USED_SHARED:11,SQLITE_DBSTATUS_CACHE_WRITE:9,SQLITE_DBSTATUS_DEFERRED_FKS:10,SQLITE_DBSTATUS_LOOKASIDE_HIT:4,SQLITE_DBSTATUS_LOOKASIDE_MISS_FULL:6,SQLITE_DBSTATUS_LOOKASIDE_MISS_SIZE:5,SQLITE_DBSTATUS_LOOKASIDE_USED:0,SQLITE_DBSTATUS_MAX:13,SQLITE_DBSTATUS_SCHEMA_USED:2,SQLITE_DBSTATUS_STMT_USED:3,SQLITE_DBSTATUS_TEMPBUF_SPILL:13,SQLITE_DELETE:9,SQLITE_DENY:1,SQLITE_DESERIALIZE_FREEONCLOSE:1,SQLITE_DESERIALIZE_READONLY:4,SQLITE_DESERIALIZE_RESIZEABLE:2,SQLITE_DETACH:25,SQLITE_DETERMINISTIC:2048,SQLITE_DIRECTONLY:524288,SQLITE_DONE:101,SQLITE_DROP_INDEX:10,SQLITE_DROP_TABLE:11,SQLITE_DROP_TEMP_INDEX:12,SQLITE_DROP_TEMP_TABLE:13,SQLITE_DROP_TEMP_TRIGGER:14,SQLITE_DROP_TEMP_VIEW:15,SQLITE_DROP_TRIGGER:16,SQLITE_DROP_VIEW:17,SQLITE_DROP_VTABLE:30,SQLITE_EMPTY:16,SQLITE_ERROR:1,SQLITE_ERROR_KEY:1281,SQLITE_ERROR_MISSING_COLLSEQ:257,SQLITE_ERROR_RESERVESIZE:1025,SQLITE_ERROR_RETRY:513,SQLITE_ERROR_SNAPSHOT:769,SQLITE_ERROR_UNABLE:1537,SQLITE_FAIL:3,SQLITE_FCNTL_BEGIN_ATOMIC_WRITE:31,SQLITE_FCNTL_BLOCK_ON_CONNECT:44,SQLITE_FCNTL_BUSYHANDLER:15,SQLITE_FCNTL_CHUNK_SIZE:6,SQLITE_FCNTL_CKPT_DONE:37,SQLITE_FCNTL_CKPT_START:39,SQLITE_FCNTL_CKSM_FILE:41,SQLITE_FCNTL_COMMIT_ATOMIC_WRITE:32,SQLITE_FCNTL_COMMIT_PHASETWO:22,SQLITE_FCNTL_DATA_VERSION:35,SQLITE_FCNTL_EXTERNAL_READER:40,SQLITE_FCNTL_FILESTAT:45,SQLITE_FCNTL_FILE_POINTER:7,SQLITE_FCNTL_GET_LOCKPROXYFILE:2,SQLITE_FCNTL_HAS_MOVED:20,SQLITE_FCNTL_JOURNAL_POINTER:28,SQLITE_FCNTL_LAST_ERRNO:4,SQLITE_FCNTL_LOCKSTATE:1,SQLITE_FCNTL_LOCK_TIMEOUT:34,SQLITE_FCNTL_MMAP_SIZE:18,SQLITE_FCNTL_NULL_IO:43,SQLITE_FCNTL_OVERWRITE:11,SQLITE_FCNTL_PDB:30,SQLITE_FCNTL_PERSIST_WAL:10,SQLITE_FCNTL_POWERSAFE_OVERWRITE:13,SQLITE_FCNTL_PRAGMA:14,SQLITE_FCNTL_RBU:26,SQLITE_FCNTL_RESERVE_BYTES:38,SQLITE_FCNTL_RESET_CACHE:42,SQLITE_FCNTL_ROLLBACK_ATOMIC_WRITE:33,SQLITE_FCNTL_SET_LOCKPROXYFILE:3,SQLITE_FCNTL_SIZE_HINT:5,SQLITE_FCNTL_SIZE_LIMIT:36,SQLITE_FCNTL_SYNC:21,SQLITE_FCNTL_SYNC_OMITTED:8,SQLITE_FCNTL_TEMPFILENAME:16,SQLITE_FCNTL_TRACE:19,SQLITE_FCNTL_VFSNAME:12,SQLITE_FCNTL_VFS_POINTER:27,SQLITE_FCNTL_WAL_BLOCK:24,SQLITE_FCNTL_WIN32_AV_RETRY:9,SQLITE_FCNTL_WIN32_GET_HANDLE:29,SQLITE_FCNTL_WIN32_SET_HANDLE:23,SQLITE_FCNTL_ZIPVFS:25,SQLITE_FINISH:2,SQLITE_FLOAT:2,SQLITE_FORMAT:24,SQLITE_FULL:13,SQLITE_FUNCTION:31,SQLITE_GET_LOCKPROXYFILE:2,SQLITE_IGNORE:2,SQLITE_INDEX_CONSTRAINT_EQ:2,SQLITE_INDEX_CONSTRAINT_FUNCTION:150,SQLITE_INDEX_CONSTRAINT_GE:32,SQLITE_INDEX_CONSTRAINT_GLOB:66,SQLITE_INDEX_CONSTRAINT_GT:4,SQLITE_INDEX_CONSTRAINT_IS:72,SQLITE_INDEX_CONSTRAINT_ISNOT:69,SQLITE_INDEX_CONSTRAINT_ISNOTNULL:70,SQLITE_INDEX_CONSTRAINT_ISNULL:71,SQLITE_INDEX_CONSTRAINT_LE:8,SQLITE_INDEX_CONSTRAINT_LIKE:65,SQLITE_INDEX_CONSTRAINT_LIMIT:73,SQLITE_INDEX_CONSTRAINT_LT:16,SQLITE_INDEX_CONSTRAINT_MATCH:64,SQLITE_INDEX_CONSTRAINT_NE:68,SQLITE_INDEX_CONSTRAINT_OFFSET:74,SQLITE_INDEX_CONSTRAINT_REGEXP:67,SQLITE_INDEX_SCAN_HEX:2,SQLITE_INDEX_SCAN_UNIQUE:1,SQLITE_INNOCUOUS:2097152,SQLITE_INSERT:18,SQLITE_INTEGER:1,SQLITE_INTERNAL:2,SQLITE_INTERRUPT:9,SQLITE_IOCAP_ATOMIC:1,SQLITE_IOCAP_ATOMIC16K:64,SQLITE_IOCAP_ATOMIC1K:4,SQLITE_IOCAP_ATOMIC2K:8,SQLITE_IOCAP_ATOMIC32K:128,SQLITE_IOCAP_ATOMIC4K:16,SQLITE_IOCAP_ATOMIC512:2,SQLITE_IOCAP_ATOMIC64K:256,SQLITE_IOCAP_ATOMIC8K:32,SQLITE_IOCAP_BATCH_ATOMIC:16384,SQLITE_IOCAP_IMMUTABLE:8192,SQLITE_IOCAP_POWERSAFE_OVERWRITE:4096,SQLITE_IOCAP_SAFE_APPEND:512,SQLITE_IOCAP_SEQUENTIAL:1024,SQLITE_IOCAP_SUBPAGE_READ:32768,SQLITE_IOCAP_UNDELETABLE_WHEN_OPEN:2048,SQLITE_IOERR:10,SQLITE_IOERR_ACCESS:3338,SQLITE_IOERR_AUTH:7178,SQLITE_IOERR_BADKEY:8970,SQLITE_IOERR_BEGIN_ATOMIC:7434,SQLITE_IOERR_BLOCKED:2826,SQLITE_IOERR_CHECKRESERVEDLOCK:3594,SQLITE_IOERR_CLOSE:4106,SQLITE_IOERR_CODEC:9226,SQLITE_IOERR_COMMIT_ATOMIC:7690,SQLITE_IOERR_CONVPATH:6666,SQLITE_IOERR_CORRUPTFS:8458,SQLITE_IOERR_DATA:8202,SQLITE_IOERR_DELETE:2570,SQLITE_IOERR_DELETE_NOENT:5898,SQLITE_IOERR_DIR_CLOSE:4362,SQLITE_IOERR_DIR_FSYNC:1290,SQLITE_IOERR_FSTAT:1802,SQLITE_IOERR_FSYNC:1034,SQLITE_IOERR_GETTEMPPATH:6410,SQLITE_IOERR_IN_PAGE:8714,SQLITE_IOERR_LOCK:3850,SQLITE_IOERR_MMAP:6154,SQLITE_IOERR_NOMEM:3082,SQLITE_IOERR_RDLOCK:2314,SQLITE_IOERR_READ:266,SQLITE_IOERR_ROLLBACK_ATOMIC:7946,SQLITE_IOERR_SEEK:5642,SQLITE_IOERR_SHMLOCK:5130,SQLITE_IOERR_SHMMAP:5386,SQLITE_IOERR_SHMOPEN:4618,SQLITE_IOERR_SHMSIZE:4874,SQLITE_IOERR_SHORT_READ:522,SQLITE_IOERR_TRUNCATE:1546,SQLITE_IOERR_UNLOCK:2058,SQLITE_IOERR_VNODE:6922,SQLITE_IOERR_WRITE:778,SQLITE_LAST_ERRNO:4,SQLITE_LIMIT_ATTACHED:7,SQLITE_LIMIT_COLUMN:2,SQLITE_LIMIT_COMPOUND_SELECT:4,SQLITE_LIMIT_EXPR_DEPTH:3,SQLITE_LIMIT_FUNCTION_ARG:6,SQLITE_LIMIT_LENGTH:0,SQLITE_LIMIT_LIKE_PATTERN_LENGTH:8,SQLITE_LIMIT_PARSER_DEPTH:12,SQLITE_LIMIT_SCHEMA:13,SQLITE_LIMIT_SQL_LENGTH:1,SQLITE_LIMIT_TRIGGER_DEPTH:10,SQLITE_LIMIT_TRIGGER_STEPS:14,SQLITE_LIMIT_VARIABLE_NUMBER:9,SQLITE_LIMIT_VDBE_OP:5,SQLITE_LIMIT_WORKER_THREADS:11,SQLITE_LOCKED:6,SQLITE_LOCKED_SHAREDCACHE:262,SQLITE_LOCKED_VTAB:518,SQLITE_LOCK_EXCLUSIVE:4,SQLITE_LOCK_NONE:0,SQLITE_LOCK_PENDING:3,SQLITE_LOCK_RESERVED:2,SQLITE_LOCK_SHARED:1,SQLITE_MISMATCH:20,SQLITE_MISUSE:21,SQLITE_MUTEX_FAST:0,SQLITE_MUTEX_RECURSIVE:1,SQLITE_MUTEX_STATIC_APP1:8,SQLITE_MUTEX_STATIC_APP2:9,SQLITE_MUTEX_STATIC_APP3:10,SQLITE_MUTEX_STATIC_LRU:6,SQLITE_MUTEX_STATIC_LRU2:7,SQLITE_MUTEX_STATIC_MAIN:2,SQLITE_MUTEX_STATIC_MASTER:2,SQLITE_MUTEX_STATIC_MEM:3,SQLITE_MUTEX_STATIC_MEM2:4,SQLITE_MUTEX_STATIC_OPEN:4,SQLITE_MUTEX_STATIC_PMEM:7,SQLITE_MUTEX_STATIC_PRNG:5,SQLITE_MUTEX_STATIC_VFS1:11,SQLITE_MUTEX_STATIC_VFS2:12,SQLITE_MUTEX_STATIC_VFS3:13,SQLITE_NOLFS:22,SQLITE_NOMEM:7,SQLITE_NOTADB:26,SQLITE_NOTFOUND:12,SQLITE_NOTICE:27,SQLITE_NOTICE_RBU:795,SQLITE_NOTICE_RECOVER_ROLLBACK:539,SQLITE_NOTICE_RECOVER_WAL:283,SQLITE_NULL:5,SQLITE_OK:0,SQLITE_OK_LOAD_PERMANENTLY:256,SQLITE_OK_SYMLINK:512,SQLITE_OPEN_AUTOPROXY:32,SQLITE_OPEN_CREATE:4,SQLITE_OPEN_DELETEONCLOSE:8,SQLITE_OPEN_EXCLUSIVE:16,SQLITE_OPEN_EXRESCODE:33554432,SQLITE_OPEN_FULLMUTEX:65536,SQLITE_OPEN_MAIN_DB:256,SQLITE_OPEN_MAIN_JOURNAL:2048,SQLITE_OPEN_MASTER_JOURNAL:16384,SQLITE_OPEN_MEMORY:128,SQLITE_OPEN_NOFOLLOW:16777216,SQLITE_OPEN_NOMUTEX:32768,SQLITE_OPEN_PRIVATECACHE:262144,SQLITE_OPEN_READONLY:1,SQLITE_OPEN_READWRITE:2,SQLITE_OPEN_SHAREDCACHE:131072,SQLITE_OPEN_SUBJOURNAL:8192,SQLITE_OPEN_SUPER_JOURNAL:16384,SQLITE_OPEN_TEMP_DB:512,SQLITE_OPEN_TEMP_JOURNAL:4096,SQLITE_OPEN_TRANSIENT_DB:1024,SQLITE_OPEN_URI:64,SQLITE_OPEN_WAL:524288,SQLITE_PERM:3,SQLITE_PRAGMA:19,SQLITE_PREPARE_DONT_LOG:16,SQLITE_PREPARE_FROM_DDL:32,SQLITE_PREPARE_NORMALIZE:2,SQLITE_PREPARE_NO_VTAB:4,SQLITE_PREPARE_PERSISTENT:1,SQLITE_PROTOCOL:15,SQLITE_RANGE:25,SQLITE_READ:20,SQLITE_READONLY:8,SQLITE_READONLY_CANTINIT:1288,SQLITE_READONLY_CANTLOCK:520,SQLITE_READONLY_DBMOVED:1032,SQLITE_READONLY_DIRECTORY:1544,SQLITE_READONLY_RECOVERY:264,SQLITE_READONLY_ROLLBACK:776,SQLITE_RECURSIVE:33,SQLITE_REINDEX:27,SQLITE_REPLACE:5,SQLITE_RESULT_SUBTYPE:16777216,SQLITE_ROLLBACK:1,SQLITE_ROW:100,SQLITE_SAVEPOINT:32,SQLITE_SCANSTAT_COMPLEX:1,SQLITE_SCANSTAT_EST:2,SQLITE_SCANSTAT_EXPLAIN:4,SQLITE_SCANSTAT_NAME:3,SQLITE_SCANSTAT_NCYCLE:7,SQLITE_SCANSTAT_NLOOP:0,SQLITE_SCANSTAT_NVISIT:1,SQLITE_SCANSTAT_PARENTID:6,SQLITE_SCANSTAT_SELECTID:5,SQLITE_SCHEMA:17,SQLITE_SELECT:21,SQLITE_SELFORDER1:33554432,SQLITE_SERIALIZE_NOCOPY:1,SQLITE_SETLK_BLOCK_ON_CONNECT:1,SQLITE_SET_LOCKPROXYFILE:3,SQLITE_SHM_EXCLUSIVE:8,SQLITE_SHM_LOCK:2,SQLITE_SHM_NLOCK:8,SQLITE_SHM_SHARED:4,SQLITE_SHM_UNLOCK:1,SQLITE_STATUS_MALLOC_COUNT:9,SQLITE_STATUS_MALLOC_SIZE:5,SQLITE_STATUS_MEMORY_USED:0,SQLITE_STATUS_PAGECACHE_OVERFLOW:2,SQLITE_STATUS_PAGECACHE_SIZE:7,SQLITE_STATUS_PAGECACHE_USED:1,SQLITE_STATUS_PARSER_STACK:6,SQLITE_STATUS_SCRATCH_OVERFLOW:4,SQLITE_STATUS_SCRATCH_SIZE:8,SQLITE_STATUS_SCRATCH_USED:3,SQLITE_STMTSTATUS_AUTOINDEX:3,SQLITE_STMTSTATUS_FILTER_HIT:8,SQLITE_STMTSTATUS_FILTER_MISS:7,SQLITE_STMTSTATUS_FULLSCAN_STEP:1,SQLITE_STMTSTATUS_MEMUSED:99,SQLITE_STMTSTATUS_REPREPARE:5,SQLITE_STMTSTATUS_RUN:6,SQLITE_STMTSTATUS_SORT:2,SQLITE_STMTSTATUS_VM_STEP:4,SQLITE_SUBTYPE:1048576,SQLITE_SYNC_DATAONLY:16,SQLITE_SYNC_FULL:3,SQLITE_SYNC_NORMAL:2,SQLITE_TESTCTRL_ALWAYS:13,SQLITE_TESTCTRL_ASSERT:12,SQLITE_TESTCTRL_ATOF:34,SQLITE_TESTCTRL_BENIGN_MALLOC_HOOKS:10,SQLITE_TESTCTRL_BITVEC_TEST:8,SQLITE_TESTCTRL_BYTEORDER:22,SQLITE_TESTCTRL_EXPLAIN_STMT:19,SQLITE_TESTCTRL_EXTRA_SCHEMA_CHECKS:29,SQLITE_TESTCTRL_FAULT_INSTALL:9,SQLITE_TESTCTRL_FIRST:5,SQLITE_TESTCTRL_FK_NO_ACTION:7,SQLITE_TESTCTRL_GETOPT:16,SQLITE_TESTCTRL_IMPOSTER:25,SQLITE_TESTCTRL_INTERNAL_FUNCTIONS:17,SQLITE_TESTCTRL_ISINIT:23,SQLITE_TESTCTRL_ISKEYWORD:16,SQLITE_TESTCTRL_JSON_SELFCHECK:14,SQLITE_TESTCTRL_LAST:34,SQLITE_TESTCTRL_LOCALTIME_FAULT:18,SQLITE_TESTCTRL_LOGEST:33,SQLITE_TESTCTRL_NEVER_CORRUPT:20,SQLITE_TESTCTRL_ONCE_RESET_THRESHOLD:19,SQLITE_TESTCTRL_OPTIMIZATIONS:15,SQLITE_TESTCTRL_PARSER_COVERAGE:26,SQLITE_TESTCTRL_PENDING_BYTE:11,SQLITE_TESTCTRL_PRNG_RESET:7,SQLITE_TESTCTRL_PRNG_RESTORE:6,SQLITE_TESTCTRL_PRNG_SAVE:5,SQLITE_TESTCTRL_PRNG_SEED:28,SQLITE_TESTCTRL_RESERVE:14,SQLITE_TESTCTRL_RESULT_INTREAL:27,SQLITE_TESTCTRL_SCRATCHMALLOC:17,SQLITE_TESTCTRL_SEEK_COUNT:30,SQLITE_TESTCTRL_SORTER_MMAP:24,SQLITE_TESTCTRL_TRACEFLAGS:31,SQLITE_TESTCTRL_TUNE:32,SQLITE_TESTCTRL_USELONGDOUBLE:34,SQLITE_TESTCTRL_VDBE_COVERAGE:21,SQLITE_TEXT:3,SQLITE_TOOBIG:18,SQLITE_TRACE_CLOSE:8,SQLITE_TRACE_PROFILE:2,SQLITE_TRACE_ROW:4,SQLITE_TRACE_STMT:1,SQLITE_TRANSACTION:22,SQLITE_TXN_NONE:0,SQLITE_TXN_READ:1,SQLITE_TXN_WRITE:2,SQLITE_UPDATE:23,SQLITE_UTF16:4,SQLITE_UTF16BE:3,SQLITE_UTF16LE:2,SQLITE_UTF16_ALIGNED:8,SQLITE_UTF8:1,SQLITE_UTF8_ZT:16,SQLITE_VERSION_NUMBER:3054001,SQLITE_VTAB_CONSTRAINT_SUPPORT:1,SQLITE_VTAB_DIRECTONLY:3,SQLITE_VTAB_INNOCUOUS:2,SQLITE_VTAB_USES_ALL_SCHEMAS:4,SQLITE_WARNING:28,SQLITE_WARNING_AUTOINDEX:284,SQLITE_WIN32_DATA_DIRECTORY_TYPE:1,SQLITE_WIN32_TEMP_DIRECTORY_TYPE:2,SQLITE_XFER:1},P="SQLITE_ABORT SQLITE_ABORT_ROLLBACK SQLITE_AUTH SQLITE_AUTH_USER SQLITE_BUSY SQLITE_BUSY_RECOVERY SQLITE_BUSY_SNAPSHOT SQLITE_BUSY_TIMEOUT SQLITE_CANTOPEN SQLITE_CANTOPEN_CONVPATH SQLITE_CANTOPEN_DIRTYWAL SQLITE_CANTOPEN_FULLPATH SQLITE_CANTOPEN_ISDIR SQLITE_CANTOPEN_NOTEMPDIR SQLITE_CANTOPEN_SYMLINK SQLITE_CONSTRAINT SQLITE_CONSTRAINT_CHECK SQLITE_CONSTRAINT_COMMITHOOK SQLITE_CONSTRAINT_DATATYPE SQLITE_CONSTRAINT_FOREIGNKEY SQLITE_CONSTRAINT_FUNCTION SQLITE_CONSTRAINT_NOTNULL SQLITE_CONSTRAINT_PINNED SQLITE_CONSTRAINT_PRIMARYKEY SQLITE_CONSTRAINT_ROWID SQLITE_CONSTRAINT_TRIGGER SQLITE_CONSTRAINT_UNIQUE SQLITE_CONSTRAINT_VTAB SQLITE_CORRUPT SQLITE_CORRUPT_INDEX SQLITE_CORRUPT_SEQUENCE SQLITE_CORRUPT_VTAB SQLITE_DONE SQLITE_EMPTY SQLITE_ERROR SQLITE_ERROR_KEY SQLITE_ERROR_MISSING_COLLSEQ SQLITE_ERROR_RESERVESIZE SQLITE_ERROR_RETRY SQLITE_ERROR_SNAPSHOT SQLITE_ERROR_UNABLE SQLITE_FORMAT SQLITE_FULL SQLITE_INTERNAL SQLITE_INTERRUPT SQLITE_IOERR SQLITE_IOERR_ACCESS SQLITE_IOERR_AUTH SQLITE_IOERR_BADKEY SQLITE_IOERR_BEGIN_ATOMIC SQLITE_IOERR_BLOCKED SQLITE_IOERR_CHECKRESERVEDLOCK SQLITE_IOERR_CLOSE SQLITE_IOERR_CODEC SQLITE_IOERR_COMMIT_ATOMIC SQLITE_IOERR_CONVPATH SQLITE_IOERR_CORRUPTFS SQLITE_IOERR_DATA SQLITE_IOERR_DELETE SQLITE_IOERR_DELETE_NOENT SQLITE_IOERR_DIR_CLOSE SQLITE_IOERR_DIR_FSYNC SQLITE_IOERR_FSTAT SQLITE_IOERR_FSYNC SQLITE_IOERR_GETTEMPPATH SQLITE_IOERR_IN_PAGE SQLITE_IOERR_LOCK SQLITE_IOERR_MMAP SQLITE_IOERR_NOMEM SQLITE_IOERR_RDLOCK SQLITE_IOERR_READ SQLITE_IOERR_ROLLBACK_ATOMIC SQLITE_IOERR_SEEK SQLITE_IOERR_SHMLOCK SQLITE_IOERR_SHMMAP SQLITE_IOERR_SHMOPEN SQLITE_IOERR_SHMSIZE SQLITE_IOERR_SHORT_READ SQLITE_IOERR_TRUNCATE SQLITE_IOERR_UNLOCK SQLITE_IOERR_VNODE SQLITE_IOERR_WRITE SQLITE_LOCKED SQLITE_LOCKED_SHAREDCACHE SQLITE_LOCKED_VTAB SQLITE_MISMATCH SQLITE_MISUSE SQLITE_NOLFS SQLITE_NOMEM SQLITE_NOTADB SQLITE_NOTFOUND SQLITE_NOTICE SQLITE_NOTICE_RBU SQLITE_NOTICE_RECOVER_ROLLBACK SQLITE_NOTICE_RECOVER_WAL SQLITE_PERM SQLITE_PROTOCOL SQLITE_RANGE SQLITE_READONLY SQLITE_READONLY_CANTINIT SQLITE_READONLY_CANTLOCK SQLITE_READONLY_DBMOVED SQLITE_READONLY_DIRECTORY SQLITE_READONLY_RECOVERY SQLITE_READONLY_ROLLBACK SQLITE_ROW SQLITE_SCHEMA SQLITE_TOOBIG SQLITE_WARNING SQLITE_WARNING_AUTOINDEX".split(" ");o.onRuntimeInitialized=function(){function e(E,a){Un(E,a instanceof Error?a.message:String(a),-1)}function r(E,a){switch(typeof a){case"boolean":Ei(E,a?1:0);break;case"number":ni(E,a);break;case"string":ti(E,a,ne(a),-1);break;case"object":if(a===null)yn(E);else if(a.length!=null){var f=Je(a.length);v.set(a,f),ii(E,f,a.length,-1),Se(f)}else Un(E,"Wrong API use : tried to return a value of an unknown type ("+a+").",-1);break;default:yn(E)}}function t(E,a){for(var f=[],C=0;C<E;C+=1){var A=te(a+4*C,"i32"),y=zt(A);if(y===1||y===2)A=ri(A);else if(y===3)y=bn(A),A=Jt(A),A=D(A,y,!0);else if(y===4){y=A,A=bn(y),y=ei(y);for(var U=new Uint8Array(A),x=0;x<A;x+=1)U[x]=v[y+x];A=U}else A=null;f.push(A)}return f}function n(E,a){this.Xa=E,this.db=a,this.Va=1,this.Hb=[]}function s(E,a){if(this.db=a,this.xb=Ce(E),this.xb===null)throw Error("Unable to allocate memory for the SQL string");this.Cb=this.xb,this.ib=this.Nb=null}function _(E){this.filename="dbfile_"+(4294967295*Math.random()>>>0),E!=null&&Nn(this.filename,E),this.handleError(ae(this.filename,p)),this.db=te(p,"i32"),Q&&si(this.db),this.Eb={},this.eb=new Map}function l(E,a){return E.replace(/[A-Z]/g,function(f){return f.toLowerCase()})+":"+a}function O(E){E.forEach(ze)}var Q=o.useOldExtensionFunctions!==!1,p=le(4),R=o.cwrap,H={};P.forEach(function(E){H[B[E]]=E});var ae=R("sqlite3_open","number",["string","number"]),Fe=R("sqlite3_close_v2","number",["number"]),rr=R("sqlite3_backup_init","number",["number","string","number","string"]),Me=R("sqlite3_backup_step","number",["number","number"]),Re=R("sqlite3_backup_finish","number",["number"]),nr=R("sqlite3_exec","number",["number","number","number","number","number"]),re=R("sqlite3_changes","number",["number"]),Xt=R("sqlite3_sql","string",["number"]),Dt=R("sqlite3_normalized_sql","string",["number"]),br=R("sqlite3_prepare_v2","number",["number","number","number","number","number"]),vt=R("sqlite3_bind_text","number",["number","number","number","number","number"]),An=R("sqlite3_bind_blob","number",["number","number","number","number","number"]),Ft=R("sqlite3_bind_double","number",["number","number","number"]),Mt=R("sqlite3_bind_int","number",["number","number","number"]),mn=R("sqlite3_bind_int64","number",["number","number","number"]),Pt=typeof R("sqlite3_memory_used","number",[])()=="bigint",Ht=R("sqlite3_bind_parameter_index","number",["number","string"]),Kt=R("sqlite3_step","number",["number"]),me=R("sqlite3_errmsg","string",["number"]),Bt=R("sqlite3_extended_errcode","number",["number"]),Gt=R("sqlite3_column_count","number",["number"]),xt=R("sqlite3_data_count","number",["number"]),Yt=R("sqlite3_column_double","number",["number","number"]),Wt=R("sqlite3_column_text","number",["number","number"]),kt=R("sqlite3_column_blob","number",["number","number"]),hn=R("sqlite3_column_bytes","number",["number","number"]),qt=R("sqlite3_column_type","number",["number","number"]),Vt=R("sqlite3_column_name","string",["number","number"]),$t=R("sqlite3_reset","number",["number"]),jt=R("sqlite3_clear_bindings","number",["number"]),Zt=R("sqlite3_finalize","number",["number"]),gn=R("sqlite3_create_function_v2","number","number string number number number number number number number".split(" ")),zt=R("sqlite3_value_type","number",["number"]),bn=R("sqlite3_value_bytes","number",["number"]),Jt=R("sqlite3_value_text","number",["number"]),ei=R("sqlite3_value_blob","number",["number"]),ri=R("sqlite3_value_double","number",["number"]),ni=R("sqlite3_result_double","",["number","number"]),yn=R("sqlite3_result_null","",["number"]),ti=R("sqlite3_result_text","",["number","string","number","number"]),ii=R("sqlite3_result_blob","",["number","number","number","number"]),Ei=R("sqlite3_result_int","",["number","number"]),Un=R("sqlite3_result_error","",["number","string","number"]),wn=R("sqlite3_aggregate_context","number",["number","number"]),si=R("RegisterExtensionFunctions","number",["number"]),Qn=R("sqlite3_update_hook","number",["number","number","number"]);n.prototype.bind=function(E){if(!this.Xa)throw"Statement closed";return this.reset(),Array.isArray(E)?this.ec(E):E!=null&&typeof E=="object"?this.fc(E):!0},n.prototype.step=function(){if(!this.Xa)throw"Statement closed";this.Va=1;var E=Kt(this.Xa);switch(E){case 100:return!0;case 101:return!1;default:throw this.db.handleError(E)}},n.prototype.Wb=function(E){return E==null&&(E=this.Va,this.Va+=1),Yt(this.Xa,E)},n.prototype.tc=function(E){if(E==null&&(E=this.Va,this.Va+=1),typeof BigInt!="function")throw Error("BigInt is not supported");return BigInt(this.Xb(E))},n.prototype.Xb=function(E){E==null&&(E=this.Va,this.Va+=1);var a=Wt(this.Xa,E);return E=hn(this.Xa,E),D(a,E,!0)},n.prototype.getBlob=function(E){E==null&&(E=this.Va,this.Va+=1);var a=hn(this.Xa,E);E=kt(this.Xa,E);for(var f=new Uint8Array(a),C=0;C<a;C+=1)f[C]=v[E+C];return f},n.prototype.get=function(E,a){a=a||{},E!=null&&this.bind(E)&&this.step(),E=[];for(var f=xt(this.Xa),C=0;C<f;C+=1)switch(qt(this.Xa,C)){case 1:var A=a.useBigInt?this.tc(C):this.Wb(C);E.push(A);break;case 2:E.push(this.Wb(C));break;case 3:E.push(this.Xb(C));break;case 4:E.push(this.getBlob(C));break;default:E.push(null)}return E},n.prototype.Lb=function(){for(var E=[],a=Gt(this.Xa),f=0;f<a;f+=1)E.push(Vt(this.Xa,f));return E},n.prototype.Vb=function(E,a){var f=this.get(E,a);return E=this.Lb(),Object.fromEntries(E.map(function(C,A){return[C,f[A]]}))},n.prototype.xc=function(){return Xt(this.Xa)},n.prototype.uc=function(){return Dt(this.Xa)},n.prototype.run=function(E){return E!=null&&this.bind(E),this.step(),this.reset()},n.prototype.jc=function(E,a){a==null&&(a=this.Va,this.Va+=1);var f=Ce(E);this.Hb.push(f),this.db.handleError(vt(this.Xa,a,f,ne(E),0))},n.prototype.dc=function(E,a){a==null&&(a=this.Va,this.Va+=1);var f=Je(E.length);v.set(E,f),this.Hb.push(f),this.db.handleError(An(this.Xa,a,f,E.length,0))},n.prototype.Rb=function(E,a){a==null&&(a=this.Va,this.Va+=1),this.db.handleError((E===(E|0)?Mt:Ft)(this.Xa,a,E))},n.prototype.cc=function(E,a){if(a==null&&(a=this.Va,this.Va+=1),BigInt.asIntN(64,E)!==E)throw new RangeError("BigInt value is out of range for a 64-bit integer: "+E);E=Pt?mn(this.Xa,a,E):mn(this.Xa,a,Number(BigInt.asIntN(32,E)),Number(E>>BigInt(32))),this.db.handleError(E)},n.prototype.hc=function(E){E==null&&(E=this.Va,this.Va+=1),An(this.Xa,E,0,0,0)},n.prototype.Sb=function(E,a){switch(a==null&&(a=this.Va,this.Va+=1),typeof E){case"string":this.jc(E,a);return;case"number":this.Rb(E,a);return;case"bigint":this.cc(E,a);return;case"boolean":this.Rb(E+0,a);return;case"object":if(E===null){this.hc(a);return}if(E.length!=null){this.dc(E,a);return}}throw"Wrong API use : tried to bind a value of an unknown type ("+E+")."},n.prototype.fc=function(E){var a=this;return Object.keys(E).forEach(function(f){var C=Ht(a.Xa,f);C!==0&&a.Sb(E[f],C)}),!0},n.prototype.ec=function(E){for(var a=0;a<E.length;a+=1)this.Sb(E[a],a+1);return!0},n.prototype.reset=function(){return this.Kb(),jt(this.Xa)===0&&$t(this.Xa)===0},n.prototype.Kb=function(){for(var E;(E=this.Hb.pop())!==void 0;)Se(E)},n.prototype.mb=function(){this.Kb();var E=Zt(this.Xa)===0;return delete this.db.Eb[this.Xa],this.Xa=0,E},s.prototype.next=function(){if(this.xb===null)return{done:!0};if(this.ib!==null&&(this.ib.mb(),this.ib=null),!this.db.db)throw this.yb(),Error("Database closed");var E=ve(),a=le(4);Qe(p),Qe(a);try{this.db.handleError(br(this.db.db,this.Cb,-1,p,a)),this.Cb=te(a,"i32");var f=te(p,"i32");return f===0?(this.yb(),{done:!0}):(this.ib=new n(f,this.db),this.db.Eb[f]=this.ib,{value:this.ib,done:!1})}catch(C){throw this.Nb=D(this.Cb),this.yb(),C}finally{De(E)}},s.prototype.yb=function(){Se(this.xb),this.xb=null},s.prototype.return=function(){return this.ib!==null&&(this.ib.mb(),this.ib=null),this.yb(),{done:!0}},s.prototype.vc=function(){return this.Nb!==null?this.Nb:D(this.Cb)},typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"&&(s.prototype[Symbol.iterator]=function(){return this}),_.prototype.run=function(E,a){if(!this.db)throw"Database closed";if(a){E=this.Ob(E,a);try{E.step()}finally{E.mb()}}else{E=Ce(E);try{this.handleError(nr(this.db,E,0,0,p))}finally{Se(E)}}return this},_.prototype.exec=function(E,a,f){if(!this.db)throw"Database closed";var C=ve(),A=null,y=null,U=null;try{U=y=Ce(E);var x=le(4);for(E=[];te(U,"i8")!==0;){Qe(p),Qe(x),this.handleError(br(this.db,U,-1,p,x));var ie=te(p,"i32");if(U=te(x,"i32"),ie!==0){var M=null;for(A=new n(ie,this),a!=null&&A.bind(a);A.step();)M===null&&(M={columns:A.Lb(),values:[]},E.push(M)),M.values.push(A.get(null,f));A.mb()}}return E}catch(V){throw A&&A.mb(),V}finally{y&&Se(y),De(C)}},_.prototype.qc=function(E,a,f,C,A){typeof a=="function"&&(C=f,f=a,a=void 0),E=this.Ob(E,a);try{for(;E.step();)f(E.Vb(null,A))}finally{E.mb()}if(typeof C=="function")return C()},_.prototype.Ob=function(E,a){E=Ce(E);try{Qe(p),this.handleError(br(this.db,E,-1,p,0))}finally{Se(E)}if(E=te(p,"i32"),E===0)throw"Nothing to prepare";var f=new n(E,this);return a!=null&&f.bind(a),this.Eb[E]=f},_.prototype.Ac=function(E){return new s(E,this)},_.prototype.sc=function(){if(!this.db)throw Error("Database closed");var E=this.filename+"_export";Nn(E,[]);var a=0,f=0;try{var C=q(E).node,A=null,y=C.Ta.write;C.Ta=Object.create(C.Ta),C.Ta.write=function(ie,M,V,ce,Ee){return A===null?y(ie,M,V,ce,Ee):(C.Ya.set(M.subarray(V,V+ce),Ee),C.Za=Math.max(C.Za,Ee+ce),ce)};var U=ae(E,p);if(a=te(p,"i32"),U!==0||(f=rr(a,"main",this.db,"main"),f===0))throw Error(me(a));if(U=Me(f,0),U===0){var x=this.exec("PRAGMA main.page_count; PRAGMA main.page_size");A=new Uint8Array(x[0].values[0][0]*x[1].values[0][0]),C.Ya=A,U=Me(f,-1)}if(U===5||U===6)throw Error("Unable to export: SQLite is busy or locked. Finish active write transactions before exporting.");if(U!==101||(U=Re(f),f=0,U!==0)||(U=Fe(a),U!==0))throw Error(me(a));return a=0,A=new Uint8Array(C.Ya.buffer,C.Ya.byteOffset,C.Za),A.length>0&&(A[18]=1,A[19]=1),A}finally{f!==0&&Re(f),a!==0&&Fe(a),Rr("/"+E)}},_.prototype.close=function(){this.db!==null&&(Object.values(this.Eb).forEach(function(E){E.mb()}),this.eb.forEach(O),this.eb.clear(),this.ob&&(ze(this.ob),this.ob=void 0),this.handleError(Fe(this.db)),Rr("/"+this.filename),this.db=null)},_.prototype.handleError=function(E){if(E===0)return null;var a=me(this.db),f=Bt(this.db);throw(f&255)!==(E&255)&&(f=E),E=Error(a),E.code=H[f],E.errcode=f,E},_.prototype.wc=function(){return re(this.db)},_.prototype.nc=function(E,a){var f=l(E,a.length);this.eb.has(f)&&(O(this.eb.get(f)),this.eb.delete(f));var C=Xe(function(A,y,U){y=t(y,U);try{var x=a.apply(null,y)}catch(ie){e(A,ie);return}r(A,x)},"viii");return this.eb.set(f,[C]),this.handleError(gn(this.db,E,a.length,1,0,C,0,0,0)),this},_.prototype.mc=function(E,a){function f(M){return U.has(M)||U.set(M,C()),U.get(M)}var C=a.init||function(){return null},A=a.finalize||function(M){return M},y=a.step;if(!y)throw"An aggregate function must have a step function in "+E;var U=new Map;a=l(E,y.length-1),this.eb.has(a)&&(O(this.eb.get(a)),this.eb.delete(a));var x=Xe(function(M,V,ce){var Ee=wn(M,1),yr=f(Ee);V=t(V,ce),yr=[yr].concat(V);try{U.set(Ee,y.apply(null,yr))}catch(Ti){U.delete(Ee),e(M,Ti)}},"viii"),ie=Xe(function(M){var V=wn(M,1);try{var ce=A(f(V))}catch(Ee){U.delete(V),e(M,Ee);return}r(M,ce),U.delete(V)},"vi");return this.eb.set(a,[x,ie]),this.handleError(gn(this.db,E,y.length-1,1,0,0,x,ie,0)),this},_.prototype.Hc=function(E){return this.ob&&(Qn(this.db,0,0),ze(this.ob),this.ob=void 0),E?(this.ob=Xe(function(a,f,C,A,y){switch(f){case 18:a="insert";break;case 23:a="update";break;case 9:a="delete";break;default:throw"unknown operationCode in updateHook callback: "+f}if(C=D(C),A=D(A),y>Number.MAX_SAFE_INTEGER)throw"rowId too big to fit inside a Number";E(a,C,A,Number(y))},"viiiij"),Qn(this.db,this.ob,0),this):this},n.prototype.bind=n.prototype.bind,n.prototype.step=n.prototype.step,n.prototype.get=n.prototype.get,n.prototype.getColumnNames=n.prototype.Lb,n.prototype.getAsObject=n.prototype.Vb,n.prototype.getSQL=n.prototype.xc,n.prototype.getNormalizedSQL=n.prototype.uc,n.prototype.run=n.prototype.run,n.prototype.reset=n.prototype.reset,n.prototype.freemem=n.prototype.Kb,n.prototype.free=n.prototype.mb,s.prototype.next=s.prototype.next,s.prototype.getRemainingSQL=s.prototype.vc,_.prototype.run=_.prototype.run,_.prototype.exec=_.prototype.exec,_.prototype.each=_.prototype.qc,_.prototype.prepare=_.prototype.Ob,_.prototype.iterateStatements=_.prototype.Ac,_.prototype.export=_.prototype.sc,_.prototype.close=_.prototype.close,_.prototype.handleError=_.prototype.handleError,_.prototype.getRowsModified=_.prototype.wc,_.prototype.create_function=_.prototype.nc,_.prototype.create_aggregate=_.prototype.mc,_.prototype.updateHook=_.prototype.Hc,o.Database=_,o.constants=Object.freeze(B)};var W="./this.program",$=(Cn=(On=globalThis.document)==null?void 0:On.currentScript)==null?void 0:Cn.src;h&&($=self.location.href);var sr="",Pr,Tr;if(b||h){try{sr=new URL(".",$).href}catch{}h&&(Tr=e=>{var r=new XMLHttpRequest;return r.open("GET",e,!1),r.responseType="arraybuffer",r.send(null),new Uint8Array(r.response)}),Pr=async e=>{if(e=await fetch(e,{credentials:"same-origin"}),e.ok)return e.arrayBuffer();throw Error(e.status+" : "+e.url)}}var _r=console.log.bind(console),se=console.error.bind(console),ge,Ke=!1,or;function Hr(){var r;if(!((r=v==null?void 0:v.buffer)!=null&&r.resizable)){var e=er.buffer;v=new Int8Array(e),Ue=new Int16Array(e),G=new Uint8Array(e),F=new Int32Array(e),w=new Uint32Array(e),Ar=new Float32Array(e),mr=new Float64Array(e),Z=new BigInt64Array(e)}}function ot(){var e=o.preRun;for(e&&(typeof e=="function"&&(e=[e]),Gr.push(...e)),e=Gr;e.length>0;)e.shift()(o)}function at(){var e=o.postRun;for(e&&(typeof e=="function"&&(e=[e]),Br.push(...e)),e=Br;e.length>0;)e.shift()(o)}function be(e){var r;throw(r=o.onAbort)==null||r.call(o,e),e=`Aborted(${e})`,se(e),Ke=!0,new WebAssembly.RuntimeError(e+". Build with -sASSERTIONS for more info.")}var ar;async function ct(e){if(!ge)try{return await Pr(e)}catch{}if(e==ar&&ge)e=new Uint8Array(ge);else if(Tr)e=Tr(e);else throw"both async and sync fetching of the wasm failed";return e}async function Lt(e,r){try{var t=await ct(e);return await WebAssembly.instantiate(t,r)}catch(n){se(`failed to asynchronously prepare wasm: ${n}`),be(n)}}async function dt(e){var r=ar;if(!ge)try{var t=fetch(r,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(t,e)}catch(n){se(`wasm streaming compile failed: ${n}`),se("falling back to ArrayBuffer instantiation")}return Lt(r,e)}class Kr{constructor(r){Le(this,"name","ExitStatus");this.message=`Program terminated with exit(${r})`,this.status=r}}var v,Br=[],Gr=[],Be=!0,G,xr=new TextDecoder,Yr=(e,r,t,n)=>{if(t=r+t,n)return t;for(;e[r]&&!(r>=t);)++r;return r},D=(e,r,t)=>e?xr.decode(G.subarray(e,Yr(G,e,r,t))):"",Wr=(e,r)=>{for(var t=0,n=e.length-1;n>=0;n--){var s=e[n];s==="."?e.splice(n,1):s===".."?(e.splice(n,1),t++):t&&(e.splice(n,1),t--)}if(r)for(;t;t--)e.unshift("..");return e},cr=e=>{var r=e.charAt(0)==="/",t=e.slice(-1)==="/";return(e=Wr(e.split("/").filter(n=>!!n),!r).join("/"))||r||(e="."),e&&t&&(e+="/"),(r?"/":"")+e},kr=e=>{var r=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(e).slice(1);return e=r[0],r=r[1],!e&&!r?".":(r&&(r=r.slice(0,-1)),e+r)},Ge=e=>e&&e.match(/([^\/]+|\/)\/*$/)[1],Nt=(...e)=>{for(var r="",t=!1,n=e.length-1;n>=-1&&!t;n--){if(t=n>=0?e[n]:"/",typeof t!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!t)return"";r=t+"/"+r,t=t.charAt(0)==="/"}return r=Wr(r.split("/").filter(s=>!!s),!t).join("/"),(t?"/":"")+r||"."},ne=e=>{for(var r=0,t=0;t<e.length;++t){var n=e.codePointAt(t);n<=127?r++:n<=2047?r+=2:n<=65535?r+=3:(r+=4,t++)}return r},J=(e,r,t,n)=>{if(!(n>0))return 0;var s=t;n=t+n-1;for(var _=0;_<e.length;++_){var l=e.codePointAt(_);if(l<=127){if(t>=n)break;r[t++]=l}else if(l<=2047){if(t+1>=n)break;r[t++]=192|l>>6,r[t++]=128|l&63}else if(l<=65535){if(t+2>=n)break;r[t++]=224|l>>12,r[t++]=128|l>>6&63,r[t++]=128|l&63}else{if(t+3>=n)break;r[t++]=240|l>>18,r[t++]=128|l>>12&63,r[t++]=128|l>>6&63,r[t++]=128|l&63,_++}}return r[t]=0,t-s},qr=e=>{var r=Array(ne(e)+1);return e=J(e,r,0,r.length),r.length=e,r},Vr=(e,r)=>{var t=0;return e&&(t|=365),r&&(t|=146),t},m={gb:null,kb(){return m.createNode(null,"/",16895,0)},createNode(e,r,t,n){if((t&61440)===24576||(t&61440)===4096)throw new S(63);return m.gb||(m.gb={dir:{node:{cb:m.Ua.cb,hb:m.Ua.hb,ub:m.Ua.ub,zb:m.Ua.zb,ac:m.Ua.ac,Gb:m.Ua.Gb,Db:m.Ua.Db,Qb:m.Ua.Qb,Fb:m.Ua.Fb},stream:{fb:m.Ta.fb}},file:{node:{cb:m.Ua.cb,hb:m.Ua.hb},stream:{fb:m.Ta.fb,read:m.Ta.read,write:m.Ta.write,Ab:m.Ta.Ab,Bb:m.Ta.Bb}},link:{node:{cb:m.Ua.cb,hb:m.Ua.hb,nb:m.Ua.nb},stream:{}},Tb:{node:{cb:m.Ua.cb,hb:m.Ua.hb},stream:Ct}}),t=tn(e,r,t,n),k(t.mode)?(t.Ua=m.gb.dir.node,t.Ta=m.gb.dir.stream,t.Ya={}):(t.mode&61440)===32768?(t.Ua=m.gb.file.node,t.Ta=m.gb.file.stream,t.Za=0,t.Ya=m.rc??(m.rc=new Uint8Array(0))):(t.mode&61440)===40960?(t.Ua=m.gb.link.node,t.Ta=m.gb.link.stream):(t.mode&61440)===8192&&(t.Ua=m.gb.Tb.node,t.Ta=m.gb.Tb.stream),t.jb=t.ab=t.$a=Date.now(),e&&(e.Ya[r]=t,e.jb=e.ab=e.$a=t.jb),t},Ua:{cb(e){var r={};return r.oc=(e.mode&61440)===8192?e.id:1,r.zc=e.id,r.mode=e.mode,r.Cc=1,r.uid=0,r.yc=0,r.wb=e.wb,k(e.mode)?r.size=4096:(e.mode&61440)===32768?r.size=e.Za:(e.mode&61440)===40960?r.size=e.link.length:r.size=0,r.jb=new Date(e.jb),r.ab=new Date(e.ab),r.$a=new Date(e.$a),r.kc=4096,r.lc=Math.ceil(r.size/r.kc),r},hb(e,r){for(var t of["mode","atime","mtime","ctime"])r[t]!=null&&(e[t]=r[t]);r.size!==void 0&&(r=r.size,e.Za!=r&&(t=e.Ya,e.Ya=new Uint8Array(r),e.Ya.set(t.subarray(0,Math.min(r,e.Za))),e.Za=r))},ub(){throw m.Ib||(m.Ib=new S(44),m.Ib.stack="<generic error, no stack>"),m.Ib},zb(e,r,t,n){return m.createNode(e,r,t,n)},ac(e,r,t){try{var n=Ne(r,t)}catch{}if(n&&k(e.mode))for(var s in n.Ya)throw new S(55);delete e.parent.Ya[e.name],r.Ya[t]=e,e.name=t,r.$a=r.ab=e.parent.$a=e.parent.ab=Date.now()},Gb(e,r){delete e.Ya[r],e.$a=e.ab=Date.now()},Db(e,r){var t=Ne(e,r),n;for(n in t.Ya)throw new S(55);delete e.Ya[r],e.$a=e.ab=Date.now()},Qb(e){return[".","..",...Object.keys(e.Ya)]},Fb(e,r,t){return e=m.createNode(e,r,41471,0),e.link=t,e},nb(e){if((e.mode&61440)!==40960)throw new S(28);return e.link}},Ta:{read(e,r,t,n,s){return s>=e.node.Za?0:(n=Math.min(e.node.Za-s,n),r.set(e.node.Ya.subarray(s,s+n),t),n)},write(e,r,t,n,s,_){if(r.buffer===v.buffer&&(_=!1),!n)return 0;if(e=e.node,e.ab=e.$a=Date.now(),_)e.Ya=r.subarray(t,t+n),e.Za=n;else if(e.Za||s){_=s+n;var l=e.Ya.length;l>=_||(_=Math.max(_,l*(l<1048576?2:1.125)>>>0),l&&(_=Math.max(_,256)),l=e.Ya.subarray(0,e.Za),e.Ya=new Uint8Array(_),e.Ya.set(l)),e.Ya.set(r.subarray(t,t+n),s),e.Za=Math.max(e.Za,s+n)}else e.Ya=r.slice(t,t+n),e.Za=n;return n},fb(e,r,t){if(t===1?r+=e.position:t===2&&(e.node.mode&61440)===32768&&(r+=e.node.Za),r<0)throw new S(28);return r},Ab(e,r,t,n,s){if((e.node.mode&61440)!==32768)throw new S(43);if(e=e.node.Ya,s&2||e.buffer!==v.buffer){s=!0,n=Math.ceil(r/65536)*65536;var _=fn(65536,n);if(_&&G.fill(0,_,_+n),n=_,!n)throw new S(48);e&&((t>0||t+r<e.length)&&(e=e.subarray?e.subarray(t,t+r):e.slice(t,t+r)),v.set(e,n))}else s=!1,n=e.byteOffset;return{Fc:n,bc:s}},Bb(e,r,t,n){return m.Ta.write(e,r,0,n,t,!1),0}}},Lr=[],xe=e=>{var r=Yr(e,0);return xr.decode(e.buffer?e.subarray(0,r):new Uint8Array(e.slice(0,r)))},$r=[];function jr(e,r){$r[e]={input:[],output:[],sb:r},Sr(e,ut)}var ut={open(e){var r=$r[e.node.wb];if(!r)throw new S(43);e.bb=r,e.seekable=!1},close(e){e.bb.sb.tb(e.bb)},tb(e){e.bb.sb.tb(e.bb)},read(e,r,t,n){if(!e.bb||!e.bb.sb.Yb)throw new S(60);for(var s=0,_=0;_<n;_++){try{var l=e.bb.sb.Yb(e.bb)}catch{throw new S(29)}if(l===void 0&&!s)throw new S(6);if(l==null||(s++,r[t+_]=l,l===10))break}return s&&(e.node.jb=Date.now()),s},write(e,r,t,n){if(!e.bb||!e.bb.sb.Pb)throw new S(60);try{for(var s=0;s<n;s++)e.bb.sb.Pb(e.bb,r[t+s])}catch{throw new S(29)}return n&&(e.node.ab=e.node.$a=Date.now()),s}},It={Yb(){var r;e:{if(!Lr.length){var e=null;if((r=globalThis.window)!=null&&r.prompt&&(e=window.prompt("Input: "),e!==null&&(e+=`
`)),!e){e=null;break e}Lr=qr(e)}e=Lr.shift()}return e},Pb(e,r){r===null||r===10?(_r(xe(e.output)),e.output=[]):r!=0&&e.output.push(r)},tb(e){var r;((r=e.output)==null?void 0:r.length)>0&&(_r(xe(e.output)),e.output=[])},Oc(){return{Kc:25856,Mc:5,Jc:191,Lc:35387,Ic:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},Pc(){return 0},Qc(){return[24,80]}},St={Pb(e,r){r===null||r===10?(se(xe(e.output)),e.output=[]):r!=0&&e.output.push(r)},tb(e){var r;((r=e.output)==null?void 0:r.length)>0&&(se(xe(e.output)),e.output=[])}},lt=()=>e=>(crypto.getRandomValues(e),0),Zr=e=>(Zr=lt())(e),dr=null,zr={},pe=[],Rt=1,Te=[],Jr=!1,en=!0,rn={},S=class{constructor(e){Le(this,"name","ErrnoError");this.Wa=e}},ft=class{constructor(){Le(this,"shared",{});Le(this,"node",null)}get flags(){return this.shared.flags}set flags(e){this.shared.flags=e}get position(){return this.shared.position}set position(e){this.shared.position=e}},pt=class{constructor(e,r,t,n){Le(this,"Ua",{});Le(this,"Ta",{});Le(this,"qb",null);e||(e=this),this.parent=e,this.kb=e.kb,this.id=Rt++,this.name=r,this.mode=t,this.wb=n,this.jb=this.ab=this.$a=Date.now()}get read(){return(this.mode&365)===365}set read(e){e?this.mode|=365:this.mode&=-366}get write(){return(this.mode&146)===146}set write(e){e?this.mode|=146:this.mode&=-147}Ec(){}};function q(e,r={}){if(!e)throw new S(44);r.Jb??(r.Jb=!0),e.charAt(0)==="/"||(e="//"+e);var t=0;e:for(;t<40;t++){e=e.split("/").filter(O=>!!O);for(var n=dr,s="/",_=0;_<e.length;_++){var l=_===e.length-1;if(l&&r.parent)break;if(e[_]!==".")if(e[_]==="..")if(s=kr(s),n===n.parent){e=s+"/"+e.slice(_+1).join("/"),t--;continue e}else n=n.parent;else{s=cr(s+"/"+e[_]);try{n=Ne(n,e[_])}catch(O){if((O==null?void 0:O.Wa)===44&&l&&r.Dc)return{path:s};throw O}if(!n.qb||l&&!r.Jb||(n=n.qb.root),(n.mode&61440)===40960&&(!l||r.pb)){if(!n.Ua.nb)throw new S(52);n=n.Ua.nb(n),n.charAt(0)==="/"||(n=kr(s)+"/"+n),e=n+"/"+e.slice(_+1).join("/");continue e}}}return{path:s,node:n}}throw new S(32)}function Nr(e){for(var r;;){if(e===e.parent)return e=e.kb.$b,r?e[e.length-1]!=="/"?`${e}/${r}`:e+r:e;r=r?`${e.name}/${r}`:e.name,e=e.parent}}function ur(e,r){for(var t=0,n=0;n<r.length;n++)t=(t<<5)-t+r.charCodeAt(n)|0;return(e+t>>>0)%Te.length}function nn(e){var r=ur(e.parent.id,e.name);if(Te[r]===e)Te[r]=e.rb;else for(r=Te[r];r;){if(r.rb===e){r.rb=e.rb;break}r=r.rb}}function Ne(e,r){var t=k(e.mode)?(t=Oe(e,"x"))?t:e.Ua.ub?0:2:54;if(t)throw new S(t);for(t=Te[ur(e.id,r)];t;t=t.rb){var n=t.name;if(t.parent.id===e.id&&n===r)return t}return e.Ua.ub(e,r)}function tn(e,r,t,n){return e=new pt(e,r,t,n),r=ur(e.parent.id,e.name),e.rb=Te[r],Te[r]=e}function k(e){return(e&61440)===16384}function Oe(e,r){return en?0:r.includes("r")&&!(e.mode&292)||r.includes("w")&&!(e.mode&146)||r.includes("x")&&!(e.mode&73)?2:0}function En(e,r){if(!k(e.mode))return 54;try{return Ne(e,r),20}catch{}return Oe(e,"wx")}function sn(e,r,t){try{var n=Ne(e,r)}catch(s){return s.Wa}if(e=Oe(e,"wx"))return e;if(t){if(!k(n.mode))return 54;if(n===n.parent||Nr(n)==="/")return 10}else if(k(n.mode))return 31;return 0}function Ir(e){if(!e)throw new S(63);return e}function Y(e){if(e=pe[e],!e)throw new S(8);return e}function Tn(e,r=-1){if(e=Object.assign(new ft,e),r==-1)e:{for(r=0;r<=4096;r++)if(!pe[r])break e;throw new S(33)}return e.lb=r,pe[r]=e}function Ot(e,r=-1){var t,n;return e=Tn(e,r),(n=(t=e.Ta)==null?void 0:t.Nc)==null||n.call(t,e),e}function Ye(e,r,t){var n=e==null?void 0:e.Ta.hb;e=n?e:r,n??(n=r.Ua.hb),Ir(n);try{n(e,t)}catch(s){throw s instanceof RangeError?new S(22):s}}var Ct={open(e){var r,t;e.Ta=zr[e.node.wb].Ta,(t=(r=e.Ta).open)==null||t.call(r,e)},fb(){throw new S(70)}};function Sr(e,r){zr[e]={Ta:r}}function _n(e,r){var t=r==="/";if(t&&dr)throw new S(10);if(!t&&r){var n=q(r,{Jb:!1});if(r=n.path,n=n.node,n.qb)throw new S(10);if(!k(n.mode))throw new S(54)}r={type:e,Rc:{},$b:r,Bc:[]},e=e.kb(r),e.kb=r,r.root=e,t?dr=e:n&&(n.qb=r,n.kb&&n.kb.Bc.push(r))}function We(e,r,t){var n=q(e,{parent:!0}).node;if(e=Ge(e),!e)throw new S(28);if(e==="."||e==="..")throw new S(20);var s=En(n,e);if(s)throw new S(s);if(!n.Ua.zb)throw new S(63);return n.Ua.zb(n,e,r,t)}function At(e,r=438){return We(e,r&4095|32768,0)}function ee(e,r=511){return We(e,r&1023|16384,0)}function ke(e,r,t){typeof t>"u"&&(t=r,r=438),We(e,r|8192,t)}function lr(e,r){if(!Nt(e))throw new S(44);var t=q(r,{parent:!0}).node;if(!t)throw new S(44);r=Ge(r);var n=En(t,r);if(n)throw new S(n);if(!t.Ua.Fb)throw new S(63);t.Ua.Fb(t,r,e)}function on(e){var r=q(e,{parent:!0}).node;e=Ge(e);var t=Ne(r,e),n=sn(r,e,!0);if(n)throw new S(n);if(!r.Ua.Db)throw new S(63);if(t.qb)throw new S(10);r.Ua.Db(r,e),nn(t)}function Rr(e){var r=q(e,{parent:!0}).node;if(!r)throw new S(44);e=Ge(e);var t=Ne(r,e),n=sn(r,e,!1);if(n)throw new S(n);if(!r.Ua.Gb)throw new S(63);if(t.qb)throw new S(10);r.Ua.Gb(r,e),nn(t)}function qe(e,r=!1){return e=q(e,{pb:!r}).node,Ir(e.Ua.cb)(e)}function an(e,r,t){Ye(e,r,{mode:t&4095|r.mode&-4096,$a:Date.now(),Ub:!1})}function Ve(e,r){e=typeof e=="string"?q(e,{pb:!0}).node:e,an(null,e,r)}function cn(e,r,t){if(k(r.mode))throw new S(31);if((r.mode&61440)!==32768)throw new S(28);var n=Oe(r,"w");if(n)throw new S(n);Ye(e,r,{size:t,timestamp:Date.now()})}function mt(e,r,t,n=!1){e=q(e,{pb:!n}),Ye(null,e.node,{jb:r,ab:t,Ub:n})}function ye(e,r,t=438){if(e==="")throw new S(44);if(typeof r=="string"){var n={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090}[r];if(typeof n>"u")throw Error(`Unknown file open mode: ${r}`);r=n}if(t=r&64?t&4095|32768:0,typeof e=="object")n=e;else{var s=e.endsWith("/");e=q(e,{pb:!(r&131072),Dc:!0}),n=e.node,e=e.path}var _=!1;if(r&64)if(n){if(r&128)throw new S(20)}else{if(s)throw new S(31);n=We(e,t|511,0),_=!0}if(!n)throw new S(44);if((n.mode&61440)===8192&&(r&=-513),r&65536&&!k(n.mode))throw new S(54);if(!_&&(n?(n.mode&61440)===40960?s=32:(s=["r","w","rw"][r&3],r&512&&(s+="w"),s=k(n.mode)&&(s!=="r"||r&576)?31:Oe(n,s)):s=44,s))throw new S(s);return r&512&&!_&&(s=n,s=typeof s=="string"?q(s,{pb:!0}).node:s,cn(null,s,0)),r&=-131713,s=Tn({node:n,path:Nr(n),flags:r,seekable:!0,position:0,Ta:n.Ta,Gc:[],error:!1}),s.Ta.open&&s.Ta.open(s),_&&Ve(n,t&511),!o.logReadFiles||r&1||e in rn||(rn[e]=1,se(`read file: ${e}`)),s}function Ln(e){var r;if(e.lb===null)throw new S(8);e.Mb&&(e.Mb=null),(r=e.node)==null||r.Ec();try{e.Ta.close&&e.Ta.close(e)}catch(t){throw t}finally{pe[e.lb]=null}e.lb=null}function dn(e,r,t){if(e.lb===null)throw new S(8);if(!e.seekable||!e.Ta.fb)throw new S(70);if(t!=0&&t!=1&&t!=2)throw new S(28);e.position=e.Ta.fb(e,r,t),e.Gc=[]}function fr(e,r,t,n,s){if(n<0||s<0)throw new S(28);if(e.lb===null)throw new S(8);if(!(e.flags&2097155))throw new S(8);if(k(e.node.mode))throw new S(31);if(!e.Ta.write)throw new S(28);e.seekable&&e.flags&1024&&dn(e,0,2);var _=typeof s<"u";if(!_)s=e.position;else if(!e.seekable)throw new S(70);return r=e.Ta.write(e,r,t,n,s,void 0),_||(e.position+=r),r}function ht(){var e,r,t;Jr=!0,e??(e=o.stdin),r??(r=o.stdout),t??(t=o.stderr),e?_e("stdin",e):lr("/dev/tty","/dev/stdin"),r?_e("stdout",null,r):lr("/dev/tty","/dev/stdout"),t?_e("stderr",null,t):lr("/dev/tty1","/dev/stderr"),ye("/dev/stdin",0),ye("/dev/stdout",1),ye("/dev/stderr",1)}function Nn(e,r){var t="/",n=e;t&&(t=typeof t=="string"?t:Nr(t),n=e?cr(t+"/"+e):t),e=Vr(!0,!0),n=At(n,e),r&&(typeof r=="string"&&(r=qr(r)),r.subarray||(r=new Uint8Array(r)),Ve(n,e|146),t=ye(n,577),fr(t,r,0,r.length,0),Ln(t),Ve(n,e))}function _e(e,r,t){e=cr("/dev/"+e);var n=Vr(!!r,!!t);_e.Zb??(_e.Zb=64);var s=_e.Zb++<<8|0;Sr(s,{open(_){_.seekable=!1},close(){var _;(_=t==null?void 0:t.buffer)!=null&&_.length&&t(10)},read(_,l,O,Q){for(var p=0,R=0;R<Q;R++){try{var H=r()}catch{throw new S(29)}if(H===void 0&&!p)throw new S(6);if(H==null)break;p++,l[O+R]=H}return p&&(_.node.jb=Date.now()),p},write(_,l,O,Q){for(var p=0;p<Q;p++)try{t(l[O+p])}catch{throw new S(29)}return Q&&(_.node.ab=_.node.$a=Date.now()),p}}),ke(e,n,s)}var X={},F,Z,w;function ue(e,r,t=!1){if(r.charAt(0)==="/")return r;if(e=e===-100?"/":Y(e).path,r.length==0){if(!t)throw new S(44);return e}return e+"/"+r}function $e(e,r){w[e>>2]=r.oc,w[e+4>>2]=r.mode,w[e+8>>2]=r.Cc,w[e+12>>2]=r.uid,w[e+16>>2]=r.yc,w[e+20>>2]=r.wb,Z[e+24>>3]=BigInt(r.size),F[e+32>>2]=4096,F[e+36>>2]=r.lc;var t=r.jb.getTime(),n=r.ab.getTime(),s=r.$a.getTime();return Z[e+40>>3]=BigInt(Math.floor(t/1e3)),w[e+48>>2]=t%1e3*1e3*1e3,Z[e+56>>3]=BigInt(Math.floor(n/1e3)),w[e+64>>2]=n%1e3*1e3*1e3,Z[e+72>>3]=BigInt(Math.floor(s/1e3)),w[e+80>>2]=s%1e3*1e3*1e3,Z[e+88>>3]=BigInt(r.zc),0}var je=void 0,Ue,Ze=()=>{var e=F[+je>>2];return je+=4,e},pr=0,gt=[0,31,60,91,121,152,182,213,244,274,305,335],bt=[0,31,59,90,120,151,181,212,243,273,304,334],un=e=>{if(!(e instanceof Kr||e=="unwind"))throw e},In=e=>{var r;throw or=e,Be||pr>0||((r=o.onExit)==null||r.call(o,e),Ke=!0),new Kr(e)},we={},Or={},Sn=()=>{var n;if(!Cr){var e={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(((n=globalThis.navigator)==null?void 0:n.language)??"C").replace("-","_")+".UTF-8",_:W},r;for(r in Or)Or[r]===void 0?delete e[r]:e[r]=Or[r];var t=[];for(r in e)t.push(`${r}=${e[r]}`);Cr=t}return Cr},Cr,Ar,mr;function Qe(e){var r="i32";switch(r.endsWith("*")&&(r="*"),r){case"i1":v[e]=0;break;case"i8":v[e]=0;break;case"i16":Ue[e>>1]=0;break;case"i32":F[e>>2]=0;break;case"i64":Z[e>>3]=BigInt(0);break;case"float":Ar[e>>2]=0;break;case"double":mr[e>>3]=0;break;case"*":w[e>>2]=0;break;default:be(`invalid type for setValue: ${r}`)}}function te(e,r="i8"){switch(r.endsWith("*")&&(r="*"),r){case"i1":return v[e];case"i8":return v[e];case"i16":return Ue[e>>1];case"i32":return F[e>>2];case"i64":return Z[e>>3];case"float":return Ar[e>>2];case"double":return mr[e>>3];case"*":return w[e>>2];default:be(`invalid type for getValue: ${r}`)}}var yt=(e,r,t,n)=>{var s={string:p=>{var R=0;if(p!=null&&p!==0){R=ne(p)+1;var H=le(R);J(p,G,H,R),R=H}return R},array:p=>{var R=le(p.length);return v.set(p,R),R}};e=o["_"+e];var _=[],l=0;if(n)for(var O=0;O<n.length;O++){var Q=s[t[O]];Q?(l||(l=ve()),_[O]=Q(n[O])):_[O]=n[O]}return t=e(..._),t=function(p){return l&&De(l),r==="string"?D(p):r==="boolean"?!!p:p}(t)},Ce=e=>{var r=ne(e)+1,t=Je(r);return t&&J(e,G,t,r),t},hr=[],Ie,ze=e=>{Ie.delete(oe.get(e)),oe.set(e,null),hr.push(e)},ln=e=>{var r=e.length;return[r%128|128,r>>7,...e]},Ut={i:127,p:127,j:126,f:125,d:124,e:111},Rn=e=>ln(Array.from(e,r=>Ut[r])),Xe=(e,r)=>{if(!Ie){Ie=new WeakMap;var t=oe.length;if(Ie)for(var n=0;n<0+t;n++){var s=oe.get(n);s&&Ie.set(s,n)}}if(t=Ie.get(e)||0)return t;t=hr.length?hr.pop():oe.grow(1);try{oe.set(t,e)}catch(_){if(!(_ instanceof TypeError))throw _;r=Uint8Array.of(0,97,115,109,1,0,0,0,1,...ln([1,96,...Rn(r.slice(1)),...Rn(r[0]==="v"?"":r[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),r=new WebAssembly.Module(r),r=new WebAssembly.Instance(r,{e:{f:e}}).exports.f,oe.set(t,r)}return Ie.set(e,t),t};Te.length=4096,_n(m,"/"),ee("/tmp"),ee("/home"),ee("/home/web_user"),function(){ee("/dev"),Sr(259,{read:()=>0,write:(n,s,_,l)=>l,fb:()=>0}),ke("/dev/null",259),jr(1280,It),jr(1536,St),ke("/dev/tty",1280),ke("/dev/tty1",1536);var e=new Uint8Array(1024),r=0,t=()=>(r||(Zr(e),r=e.byteLength),e[--r]);_e("random",t),_e("urandom",t),ee("/dev/shm"),ee("/dev/shm/tmp")}(),function(){ee("/proc");var e=ee("/proc/self");ee("/proc/self/fd"),_n({kb(){var r=tn(e,"fd",16895,73);return r.Ta={fb:m.Ta.fb},r.Ua={ub(t,n){t=+n;var s=Y(t);return t={parent:null,kb:{$b:"fake"},Ua:{nb:()=>s.path},id:t+1},t.parent=t},Qb(){return Array.from(pe.entries()).filter(([,t])=>t).map(([t])=>t.toString())}},r}},"/proc/self/fd")}(),o.noExitRuntime&&(Be=o.noExitRuntime),o.print&&(_r=o.print),o.printErr&&(se=o.printErr),o.wasmBinary&&(ge=o.wasmBinary),o.thisProgram&&(W=o.thisProgram);var Ae=o.preInit;if(Ae)for(typeof Ae=="function"&&(o.preInit=Ae=[Ae]);Ae.length>0;)Ae.shift()();o.stackSave=()=>ve(),o.stackRestore=e=>De(e),o.stackAlloc=e=>le(e),o.cwrap=(e,r,t,n)=>{var s=!t||t.every(_=>_==="number"||_==="boolean");return r!=="string"&&s&&!n?o["_"+e]:(..._)=>yt(e,r,t,_)},o.addFunction=Xe,o.removeFunction=ze,o.UTF8ToString=D,o.lengthBytesUTF8=ne,o.stringToNewUTF8=Ce,o.writeArrayToMemory=(e,r)=>{v.set(e,r)};var Je,Se,fn,pn,De,le,ve,er,oe,wt={a:(e,r,t,n)=>be(`Assertion failed: ${D(e)}, at: `+[r?D(r):"unknown filename",t,n?D(n):"unknown function"]),i:function(e,r){try{return e=D(e),Ve(e,r),0}catch(t){if(typeof X>"u"||t.name!=="ErrnoError")throw t;return-t.Wa}},D:function(e,r,t){try{if(r=D(r),r=ue(e,r),t&-8)return-28;var n=q(r,{pb:!0}).node;return n?(e="",t&4&&(e+="r"),t&2&&(e+="w"),t&1&&(e+="x"),e&&Oe(n,e)?-2:0):-44}catch(s){if(typeof X>"u"||s.name!=="ErrnoError")throw s;return-s.Wa}},j:function(e,r){try{var t=Y(e);return an(t,t.node,r),0}catch(n){if(typeof X>"u"||n.name!=="ErrnoError")throw n;return-n.Wa}},h:function(e){try{var r=Y(e);return Ye(r,r.node,{timestamp:Date.now(),Ub:!1}),0}catch(t){if(typeof X>"u"||t.name!=="ErrnoError")throw t;return-t.Wa}},b:function(e,r,t){je=t;try{var n=Y(e);switch(r){case 0:var s=Ze();if(s<0)break;for(;pe[s];)s++;return Ot(n,s).lb;case 1:case 2:return 0;case 3:return n.flags;case 4:return s=Ze(),n.flags=n.flags&-289793|s&289792,0;case 12:return s=Ze(),Ue[s+0>>1]=2,0;case 13:case 14:return 0}return-28}catch(_){if(typeof X>"u"||_.name!=="ErrnoError")throw _;return-_.Wa}},g:function(e,r){try{var t=Y(e),n=t.node,s=t.Ta.cb;e=s?t:n,s??(s=n.Ua.cb),Ir(s);var _=s(e);return $e(r,_)}catch(l){if(typeof X>"u"||l.name!=="ErrnoError")throw l;return-l.Wa}},J:function(e,r){r=r<-9007199254740992||r>9007199254740992?NaN:Number(r);try{if(isNaN(r))return-22;var t=Y(e);if(r<0||!(t.flags&2097155))throw new S(28);return cn(t,t.node,r),0}catch(n){if(typeof X>"u"||n.name!=="ErrnoError")throw n;return-n.Wa}},I:function(e,r){try{if(!r)return-28;var t=ne("/")+1;return r<t?-68:(J("/",G,e,r),t)}catch(n){if(typeof X>"u"||n.name!=="ErrnoError")throw n;return-n.Wa}},F:()=>0,M:function(e,r){try{return e=D(e),$e(r,qe(e,!0))}catch(t){if(typeof X>"u"||t.name!=="ErrnoError")throw t;return-t.Wa}},C:function(e,r,t){try{return r=D(r),r=ue(e,r),ee(r,t&-19),0}catch(n){if(typeof X>"u"||n.name!=="ErrnoError")throw n;return-n.Wa}},L:function(e,r,t,n){try{r=D(r);var s=n&256;return r=ue(e,r,n&4096),$e(t,s?qe(r,!0):qe(r))}catch(_){if(typeof X>"u"||_.name!=="ErrnoError")throw _;return-_.Wa}},x:function(e,r,t,n){je=n;try{r=D(r),r=ue(e,r);var s=n?Ze():0;return t&64&&(s&=-19),ye(r,t,s).lb}catch(_){if(typeof X>"u"||_.name!=="ErrnoError")throw _;return-_.Wa}},s:function(e,r,t,n){try{if(r=D(r),r=ue(e,r),n<=0)return-28;var s=q(r).node;if(!s)throw new S(44);if(!s.Ua.nb)throw new S(28);var _=s.Ua.nb(s),l=Math.min(n,ne(_)),O=v[t+l];return J(_,G,t,n+1),v[t+l]=O,l}catch(Q){if(typeof X>"u"||Q.name!=="ErrnoError")throw Q;return-Q.Wa}},r:function(e){try{return e=D(e),on(e),0}catch(r){if(typeof X>"u"||r.name!=="ErrnoError")throw r;return-r.Wa}},N:function(e,r){try{return e=D(e),$e(r,qe(e))}catch(t){if(typeof X>"u"||t.name!=="ErrnoError")throw t;return-t.Wa}},o:function(e,r,t){try{if(r=D(r),r=ue(e,r),t)if(t===512)on(r);else return-28;else Rr(r);return 0}catch(n){if(typeof X>"u"||n.name!=="ErrnoError")throw n;return-n.Wa}},n:function(e,r,t,n){try{n&=256,r=D(r),r=ue(e,r,!0);var s=Date.now();if(t){let O=function(Q){var p=F[Q+8>>2];return p==1073741823?s:p==1073741822?null:(w[Q>>2]+F[Q+4>>2]*4294967296)*1e3+Math.floor(p/1e6)};var _=O(t),l=O(t+16)}else l=_=s;return(l??_)!==null&&mt(r,_,l,n),0}catch(O){if(typeof X>"u"||O.name!=="ErrnoError")throw O;return-O.Wa}},w:()=>be(""),v:()=>{Be=!1,pr=0},A:function(e,r){if(e=e<-9007199254740992||e>9007199254740992?NaN:Number(e),e=new Date(e*1e3),isNaN(e.getTime()))return 1;F[r>>2]=e.getSeconds(),F[r+4>>2]=e.getMinutes(),F[r+8>>2]=e.getHours(),F[r+12>>2]=e.getDate(),F[r+16>>2]=e.getMonth(),F[r+20>>2]=e.getFullYear()-1900,F[r+24>>2]=e.getDay();var t=e.getFullYear();F[r+28>>2]=(t%4!==0||t%100===0&&t%400!==0?bt:gt)[e.getMonth()]+e.getDate()-1|0,F[r+36>>2]=-(e.getTimezoneOffset()*60),t=new Date(e.getFullYear(),6,1).getTimezoneOffset();var n=new Date(e.getFullYear(),0,1).getTimezoneOffset();return F[r+32>>2]=(t!=n&&e.getTimezoneOffset()==Math.min(n,t))|0,0},y:function(e,r,t,n,s,_,l){s=s<-9007199254740992||s>9007199254740992?NaN:Number(s);try{var O=Y(n);if(r&2&&!(t&2)&&(O.flags&2097155)!==2)throw new S(2);if((O.flags&2097155)===1)throw new S(2);if(!O.Ta.Ab)throw new S(43);if(!e)throw new S(28);var Q=O.Ta.Ab(O,e,s,r,t),p=Q.Fc;return F[_>>2]=Q.bc,w[l>>2]=p,0}catch(R){if(typeof X>"u"||R.name!=="ErrnoError")throw R;return-R.Wa}},z:function(e,r,t,n,s,_){_=_<-9007199254740992||_>9007199254740992?NaN:Number(_);try{var l=Y(s);if(t&2){if((l.node.mode&61440)!==32768)throw new S(43);n&2||l.Ta.Bb&&l.Ta.Bb(l,G.subarray(e,e+r),_,r,n)}}catch(O){if(typeof X>"u"||O.name!=="ErrnoError")throw O;return-O.Wa}},k:(e,r)=>{if(we[e]&&(clearTimeout(we[e].id),delete we[e]),!r)return 0;var t=setTimeout(()=>{delete we[e];var n=[e,performance.now()],s=pn;if(!Ke)try{s(...n)}catch(_){un(_)}finally{if(!(Be||pr>0))try{or=n=or,In(n)}catch(_){un(_)}}},r);return we[e]={id:t,Sc:r},0},B:(e,r,t,n)=>{var s=new Date().getFullYear(),_=new Date(s,0,1).getTimezoneOffset();s=new Date(s,6,1).getTimezoneOffset(),w[e>>2]=Math.max(_,s)*60,F[r>>2]=+(_!=s),r=l=>{var O=Math.abs(l);return`UTC${l>=0?"-":"+"}${String(Math.floor(O/60)).padStart(2,"0")}${String(O%60).padStart(2,"0")}`},e=r(_),r=r(s),s<_?(J(e,G,t,17),J(r,G,n,17)):(J(e,G,n,17),J(r,G,t,17))},d:()=>Date.now(),p:()=>2147483648,c:()=>performance.now(),l:e=>{var r=G.length;if(e>>>=0,e>2147483648)return!1;for(var t=1;t<=4;t*=2){var n=r*(1+.2/t);n=Math.min(n,e+100663296);e:{n=(Math.min(2147483648,Math.ceil(Math.max(e,n)/65536)*65536)-er.buffer.byteLength+65535)/65536|0;try{er.grow(n),Hr();var s=1;break e}catch{}s=void 0}if(s)return!0}return!1},G:(e,r)=>{var t=0,n=0,s;for(s of Sn()){var _=r+t;w[e+n>>2]=_,t+=J(s,G,_,1/0)+1,n+=4}return 0},H:(e,r)=>{var t=Sn();w[e>>2]=t.length,e=0;for(var n of t)e+=ne(n)+1;return w[r>>2]=e,0},e:function(e){try{var r=Y(e);return Ln(r),0}catch(t){if(typeof X>"u"||t.name!=="ErrnoError")throw t;return t.Wa}},m:function(e,r){try{var t=Y(e);return v[r]=t.bb?2:k(t.mode)?3:(t.mode&61440)===40960?7:4,Ue[r+2>>1]=0,Z[r+8>>3]=BigInt(0),Z[r+16>>3]=BigInt(0),0}catch(n){if(typeof X>"u"||n.name!=="ErrnoError")throw n;return n.Wa}},t:function(e,r,t,n){try{e:{var s=Y(e);e=r;for(var _,l=r=0;l<t;l++){var O=w[e>>2],Q=w[e+4>>2];e+=8;try{var p=s,R=O,H=Q,ae=_,Fe=v;if(H<0||ae<0)throw new S(28);if(p.lb===null)throw new S(8);if((p.flags&2097155)===1)throw new S(8);if(k(p.node.mode))throw new S(31);if(!p.Ta.read)throw new S(28);var rr=typeof ae<"u";if(!rr)ae=p.position;else if(!p.seekable)throw new S(70);var Me=p.Ta.read(p,Fe,R,H,ae);rr||(p.position+=Me);var Re=Me}catch(re){if(r>0&&re instanceof S&&(re.Wa==6||re.Wa==6))break;throw re}if(Re<0){var nr=-1;break e}if(r+=Re,Re<Q)break;typeof _<"u"&&(_+=Re)}nr=r}return w[n>>2]=nr,0}catch(re){if(typeof X>"u"||re.name!=="ErrnoError")throw re;return re.Wa}},E:function(e,r,t,n){r=r<-9007199254740992||r>9007199254740992?NaN:Number(r);try{if(isNaN(r))return 22;var s=Y(e);return dn(s,r,t),Z[n>>3]=BigInt(s.position),s.Mb&&!r&&t===0&&(s.Mb=null),0}catch(_){if(typeof X>"u"||_.name!=="ErrnoError")throw _;return _.Wa}},K:function(e){var t,n;try{var r=Y(e);return(n=(t=r.Ta)==null?void 0:t.tb)==null?void 0:n.call(t,r)}catch(s){if(typeof X>"u"||s.name!=="ErrnoError")throw s;return s.Wa}},q:function(e,r,t,n){try{var s=Y(e);if(e=r,t==1)var _=fr(s,v,w[e>>2],w[e+4>>2]);else{for(var l=r=0,O=e;l<t;l++,O+=8)r+=w[O+4>>2];var Q=new Uint8Array(r);for(l=O=0;l<t;l++,e+=8){var p=w[e>>2],R=w[e+4>>2];Q.set(G.subarray(p,p+R),O),O+=R}_=fr(s,Q,0,r)}return w[n>>2]=_,0}catch(H){if(typeof X>"u"||H.name!=="ErrnoError")throw H;return H.Wa}},u:In,f:function(e){console.warn("sql.js: legacy function "+D(e)+"() is deprecated and will be disabled by default in the next major version. Initialize with useOldExtensionFunctions: false to use native SQLite functions. See https://github.com/sql-js/sql.js/pull/647")}};async function Qt(){var r;ot();var e=o.setStatus;e&&(e("Running..."),await new Promise(t=>setTimeout(t,1)),setTimeout(e,1,"")),Ke||(o.noFSInit||Jr||ht(),gr.P(),en=!1,(r=o.onRuntimeInitialized)==null||r.call(o),at())}var gr;return async function(){function e(n){return n=gr=n.exports,o._sqlite3_memory_used=n.R,o._sqlite3_free=n.S,o._sqlite3_value_text=n.T,o._sqlite3_prepare_v2=n.U,o._sqlite3_step=n.V,o._sqlite3_reset=n.W,o._sqlite3_exec=n.X,o._sqlite3_finalize=n.Y,o._sqlite3_column_name=n.Z,o._sqlite3_column_text=n._,o._sqlite3_column_type=n.$,o._sqlite3_errmsg=n.aa,o._sqlite3_backup_init=n.ba,o._sqlite3_backup_step=n.ca,o._sqlite3_backup_finish=n.da,o._sqlite3_clear_bindings=n.ea,o._sqlite3_value_blob=n.fa,o._sqlite3_value_bytes=n.ga,o._sqlite3_value_double=n.ha,o._sqlite3_value_int=n.ia,o._sqlite3_value_type=n.ja,o._sqlite3_result_blob=n.ka,o._sqlite3_result_double=n.la,o._sqlite3_result_error=n.ma,o._sqlite3_result_int=n.na,o._sqlite3_result_int64=n.oa,o._sqlite3_result_null=n.pa,o._sqlite3_result_text=n.qa,o._sqlite3_aggregate_context=n.ra,o._sqlite3_column_count=n.sa,o._sqlite3_data_count=n.ta,o._sqlite3_column_blob=n.ua,o._sqlite3_column_bytes=n.va,o._sqlite3_column_double=n.wa,o._sqlite3_bind_blob=n.xa,o._sqlite3_bind_double=n.ya,o._sqlite3_bind_int=n.za,o._sqlite3_bind_int64=n.Aa,o._sqlite3_bind_text=n.Ba,o._sqlite3_bind_parameter_index=n.Ca,o._sqlite3_sql=n.Da,o._sqlite3_normalized_sql=n.Ea,o._sqlite3_changes=n.Fa,o._sqlite3_close_v2=n.Ga,o._sqlite3_create_function_v2=n.Ha,o._sqlite3_update_hook=n.Ia,o._sqlite3_extended_errcode=n.Ja,o._sqlite3_open=n.Ka,Je=o._malloc=n.La,Se=o._free=n.Ma,o._RegisterExtensionFunctions=n.Na,fn=n.Oa,pn=n.Pa,De=n.Qa,le=n.Ra,ve=n.Sa,er=n.O,oe=n.Q,Hr(),gr}var r={a:wt},t=o.instantiateWasm;return t?new Promise(n=>{t(r,s=>n(e(s)))}):(ar??(ar=o.locateFile?o.locateFile("sql-wasm-browser.wasm",sr):sr+"sql-wasm-browser.wasm"),function(n){return e(n.instance)}(await dt(r)))}().then(()=>Qt()),I}),d)};i.exports=c,i.exports.default=c})(z);var fe=z.exports,Xn=de(fe),Dn=""+new URL("sql-wasm-Bu87Kycj.wasm",self.location.href).href,vn=`-- =====================================================================\r
-- Veterinary Medical Reference — CONTENT database (scientific data)\r
-- Schema version: 3  (2: emergency dose-match triggers; 3: book-extracted content, clinical cases, surgery)\r
--\r
-- This database holds the scientific content only. It is replaced as a\r
-- whole when a new content package is published ("Check for Updates"),\r
-- so it never contains user data. User data lives in user.sql.\r
--\r
-- Conventions\r
--   * Stable TEXT primary keys (e.g. 'sp_cat', 'drug_000123'). IDs never\r
--     change once published, so links, favourites and sync stay valid.\r
--   * Bilingual display fields use *_ar / *_en column pairs.\r
--   * Every scientific record carries a review lifecycle:\r
--       status: draft -> in_review -> published -> retired\r
--       is_demo = 1 marks sample data that must never be published.\r
--     A record can only be 'published' if it is not demo data and a\r
--     reviewer + review date are recorded (enforced by CHECK).\r
--       status 'extracted' = added automatically by the Book Center from a\r
--     cited book page and NOT reviewed by a person. It is shown to users,\r
--     always labelled as such together with its book and page, and must\r
--     carry its source (enforced by CHECK on doses / via entity_references).\r
--   * Doses are ALWAYS tied to exactly one species (NOT NULL). There is\r
--     no "all species" dose. Lookups never fall back to another species.\r
--   * 'references' is an SQL keyword, so the table is named\r
--     scientific_references.\r
-- =====================================================================\r
\r
PRAGMA foreign_keys = ON;\r
\r
-- ---------------------------------------------------------------------\r
-- Users, roles and audit (mirrored from the server for the admin app)\r
-- ---------------------------------------------------------------------\r
CREATE TABLE roles (\r
  id               TEXT PRIMARY KEY CHECK (id IN ('super_admin','scientific_editor','medical_reviewer','user')),\r
  name_ar          TEXT NOT NULL,\r
  name_en          TEXT NOT NULL,\r
  permissions_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(permissions_json))\r
);\r
\r
CREATE TABLE users (\r
  id           TEXT PRIMARY KEY,\r
  email        TEXT NOT NULL UNIQUE COLLATE NOCASE,\r
  display_name TEXT NOT NULL,\r
  role_id      TEXT NOT NULL REFERENCES roles(id),\r
  is_active    INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0,1)),\r
  created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))\r
);\r
\r
CREATE TABLE audit_logs (\r
  id          INTEGER PRIMARY KEY AUTOINCREMENT,\r
  user_id     TEXT REFERENCES users(id),\r
  action      TEXT NOT NULL CHECK (action IN ('create','update','delete','submit_review','approve','reject','publish','retire','import','export','backup','restore')),\r
  entity_type TEXT NOT NULL,\r
  entity_id   TEXT,\r
  before_json TEXT CHECK (before_json IS NULL OR json_valid(before_json)),\r
  after_json  TEXT CHECK (after_json IS NULL OR json_valid(after_json)),\r
  note        TEXT,\r
  created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))\r
);\r
CREATE INDEX idx_audit_entity ON audit_logs(entity_type, entity_id);\r
\r
-- Full snapshot history for every scientific record (Version History).\r
CREATE TABLE record_versions (\r
  id            INTEGER PRIMARY KEY AUTOINCREMENT,\r
  entity_type   TEXT NOT NULL,\r
  entity_id     TEXT NOT NULL,\r
  version       INTEGER NOT NULL CHECK (version >= 1),\r
  snapshot_json TEXT NOT NULL CHECK (json_valid(snapshot_json)),\r
  changed_by    TEXT REFERENCES users(id),\r
  change_note   TEXT,\r
  created_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),\r
  UNIQUE (entity_type, entity_id, version)\r
);\r
\r
-- Content package versions (separate from the app version).\r
CREATE TABLE database_versions (\r
  version        INTEGER PRIMARY KEY CHECK (version >= 1),\r
  schema_version INTEGER NOT NULL CHECK (schema_version >= 1),\r
  released_at    TEXT NOT NULL,\r
  is_demo        INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),\r
  checksum       TEXT,\r
  notes_ar       TEXT,\r
  notes_en       TEXT\r
);\r
\r
-- ---------------------------------------------------------------------\r
-- Scientific references and evidence\r
-- ---------------------------------------------------------------------\r
CREATE TABLE scientific_references (\r
  id               TEXT PRIMARY KEY,\r
  ref_type         TEXT NOT NULL CHECK (ref_type IN ('book','manual','journal_article','regulatory','university','website','product_label','other')),\r
  title            TEXT NOT NULL,\r
  authors          TEXT,\r
  publisher        TEXT,\r
  publication_year INTEGER CHECK (publication_year IS NULL OR publication_year BETWEEN 1800 AND 2100),\r
  edition          TEXT,\r
  doi              TEXT,\r
  url              TEXT CHECK (url IS NULL OR url LIKE 'http%'),\r
  isbn             TEXT,\r
  -- A reference is only usable for published content once a human has\r
  -- confirmed the citation details against the actual source.\r
  is_verified      INTEGER NOT NULL DEFAULT 0 CHECK (is_verified IN (0,1)),\r
  verified_by      TEXT REFERENCES users(id),\r
  verified_at      TEXT,\r
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),\r
  last_reviewed_at TEXT,\r
  notes            TEXT,\r
  CHECK (is_verified = 0 OR (verified_by IS NOT NULL AND verified_at IS NOT NULL AND is_demo = 0))\r
);\r
\r
-- Generic link: any record -> reference, with page / section detail.\r
CREATE TABLE entity_references (\r
  id             INTEGER PRIMARY KEY AUTOINCREMENT,\r
  entity_type    TEXT NOT NULL,\r
  entity_id      TEXT NOT NULL,\r
  reference_id   TEXT NOT NULL REFERENCES scientific_references(id) ON DELETE RESTRICT,\r
  field          TEXT,               -- which field the citation supports (optional)\r
  page           TEXT,               -- only when actually known\r
  evidence_level TEXT CHECK (evidence_level IS NULL OR evidence_level IN ('high','moderate','low','insufficient')),\r
  chapter        TEXT,               -- book chapter (Book Center)\r
  quote          TEXT,               -- verbatim supporting text (Book Center)\r
  is_extracted   INTEGER NOT NULL DEFAULT 0 CHECK (is_extracted IN (0,1)),\r
  UNIQUE (entity_type, entity_id, reference_id, field)\r
);\r
CREATE INDEX idx_entity_refs ON entity_references(entity_type, entity_id);\r
\r
-- ---------------------------------------------------------------------\r
-- Species, groups, breeds\r
-- ---------------------------------------------------------------------\r
CREATE TABLE species (\r
  id                       TEXT PRIMARY KEY,\r
  code                     TEXT NOT NULL UNIQUE,\r
  name_ar                  TEXT NOT NULL,\r
  name_en                  TEXT NOT NULL,\r
  scientific_name          TEXT,\r
  is_food_producing        INTEGER NOT NULL DEFAULT 0 CHECK (is_food_producing IN (0,1)),\r
  -- 1 = the user must pick an animal group before doses are shown (e.g. birds)\r
  requires_group_selection INTEGER NOT NULL DEFAULT 0 CHECK (requires_group_selection IN (0,1)),\r
  icon                     TEXT,\r
  color                    TEXT,\r
  sort_order               INTEGER NOT NULL DEFAULT 0,\r
  is_active                INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0,1))\r
);\r
\r
CREATE TABLE animal_groups (\r
  id          TEXT PRIMARY KEY,\r
  species_id  TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,\r
  code        TEXT NOT NULL,\r
  name_ar     TEXT NOT NULL,\r
  name_en     TEXT NOT NULL,\r
  group_kind  TEXT NOT NULL DEFAULT 'type' CHECK (group_kind IN ('type','production','age','use')),\r
  sort_order  INTEGER NOT NULL DEFAULT 0,\r
  UNIQUE (species_id, code)\r
);\r
CREATE INDEX idx_groups_species ON animal_groups(species_id);\r
\r
CREATE TABLE breeds (\r
  id         TEXT PRIMARY KEY,\r
  species_id TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,\r
  group_id   TEXT REFERENCES animal_groups(id) ON DELETE SET NULL,\r
  name_ar    TEXT NOT NULL,\r
  name_en    TEXT NOT NULL,\r
  notes      TEXT,\r
  UNIQUE (species_id, name_en)\r
);\r
\r
-- ---------------------------------------------------------------------\r
-- Diseases\r
-- ---------------------------------------------------------------------\r
-- Categories are per species (each species has its own section tree,\r
-- e.g. 'Mastitis' only exists for cattle).\r
CREATE TABLE disease_categories (\r
  id         TEXT PRIMARY KEY,\r
  species_id TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,\r
  code       TEXT NOT NULL,\r
  name_ar    TEXT NOT NULL,\r
  name_en    TEXT NOT NULL,\r
  kind       TEXT NOT NULL DEFAULT 'disease' CHECK (kind IN ('disease','clinical','drugs','other')),\r
  sort_order INTEGER NOT NULL DEFAULT 0,\r
  UNIQUE (species_id, code)\r
);\r
CREATE INDEX idx_dcat_species ON disease_categories(species_id, sort_order);\r
\r
CREATE TABLE diseases (\r
  id                       TEXT PRIMARY KEY,\r
  scientific_name          TEXT,\r
  common_name_ar           TEXT NOT NULL,\r
  common_name_en           TEXT NOT NULL,\r
  organism_type            TEXT CHECK (organism_type IS NULL OR organism_type IN ('virus','bacterium','fungus','parasite','protozoa','prion','toxin','metabolic','nutritional','genetic','neoplastic','immune_mediated','idiopathic','other')),\r
  causative_organism       TEXT,\r
  definition_ar            TEXT, definition_en            TEXT,\r
  etiology_ar              TEXT, etiology_en              TEXT,\r
  transmission_ar          TEXT, transmission_en          TEXT,\r
  incubation_period        TEXT,\r
  clinical_signs_ar        TEXT, clinical_signs_en        TEXT,\r
  pathological_findings_ar TEXT, pathological_findings_en TEXT,\r
  diagnostic_methods_ar    TEXT, diagnostic_methods_en    TEXT,\r
  treatment_ar             TEXT, treatment_en             TEXT,\r
  supportive_treatment_ar  TEXT, supportive_treatment_en  TEXT,\r
  prevention_ar            TEXT, prevention_en            TEXT,\r
  control_ar               TEXT, control_en               TEXT,\r
  vaccination_ar           TEXT, vaccination_en           TEXT,\r
  prognosis_ar             TEXT, prognosis_en             TEXT,\r
  complications_ar         TEXT, complications_en         TEXT,\r
  is_zoonotic              INTEGER CHECK (is_zoonotic IS NULL OR is_zoonotic IN (0,1)),\r
  is_notifiable            INTEGER CHECK (is_notifiable IS NULL OR is_notifiable IN (0,1)),\r
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),\r
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),\r
  version          INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),\r
  reviewed_by      TEXT REFERENCES users(id),\r
  last_reviewed_at TEXT,\r
  created_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),\r
  updated_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),\r
  CHECK (status <> 'published' OR (is_demo = 0 AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL))\r
);\r
CREATE INDEX idx_diseases_status ON diseases(status);\r
\r
CREATE TABLE disease_species (\r
  id          INTEGER PRIMARY KEY AUTOINCREMENT,\r
  disease_id  TEXT NOT NULL REFERENCES diseases(id) ON DELETE CASCADE,\r
  species_id  TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,\r
  group_id    TEXT REFERENCES animal_groups(id) ON DELETE CASCADE,\r
  category_id TEXT REFERENCES disease_categories(id) ON DELETE SET NULL,\r
  notes_ar    TEXT,\r
  notes_en    TEXT\r
);\r
CREATE UNIQUE INDEX ux_disease_species ON disease_species(disease_id, species_id, COALESCE(group_id,''), COALESCE(category_id,''));\r
CREATE INDEX idx_ds_species ON disease_species(species_id, category_id);\r
\r
-- category must belong to the same species as the link row\r
CREATE TRIGGER trg_disease_species_category_match\r
BEFORE INSERT ON disease_species\r
WHEN NEW.category_id IS NOT NULL\r
 AND (SELECT species_id FROM disease_categories WHERE id = NEW.category_id) <> NEW.species_id\r
BEGIN\r
  SELECT RAISE(ABORT, 'disease_species: category belongs to a different species');\r
END;\r
\r
CREATE TABLE symptoms (\r
  id          TEXT PRIMARY KEY,\r
  name_ar     TEXT NOT NULL,\r
  name_en     TEXT NOT NULL UNIQUE,\r
  body_system TEXT\r
);\r
\r
CREATE TABLE disease_symptoms (\r
  disease_id      TEXT NOT NULL REFERENCES diseases(id) ON DELETE CASCADE,\r
  symptom_id      TEXT NOT NULL REFERENCES symptoms(id) ON DELETE CASCADE,\r
  species_id      TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,\r
  frequency       TEXT CHECK (frequency IS NULL OR frequency IN ('common','occasional','rare')),\r
  is_pathognomonic INTEGER NOT NULL DEFAULT 0 CHECK (is_pathognomonic IN (0,1)),\r
  PRIMARY KEY (disease_id, symptom_id, species_id)\r
);\r
CREATE INDEX idx_dsym_symptom ON disease_symptoms(symptom_id, species_id);\r
\r
CREATE TABLE differential_diagnoses (\r
  disease_id              TEXT NOT NULL REFERENCES diseases(id) ON DELETE CASCADE,\r
  differential_disease_id TEXT NOT NULL REFERENCES diseases(id) ON DELETE CASCADE,\r
  species_id              TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,\r
  distinguishing_ar       TEXT,\r
  distinguishing_en       TEXT,\r
  PRIMARY KEY (disease_id, differential_disease_id, species_id),\r
  CHECK (disease_id <> differential_disease_id)\r
);\r
\r
-- ---------------------------------------------------------------------\r
-- Drugs\r
-- ---------------------------------------------------------------------\r
CREATE TABLE drug_categories (\r
  id         TEXT PRIMARY KEY,\r
  parent_id  TEXT REFERENCES drug_categories(id) ON DELETE SET NULL,\r
  code       TEXT NOT NULL UNIQUE,\r
  name_ar    TEXT NOT NULL,\r
  name_en    TEXT NOT NULL,\r
  sort_order INTEGER NOT NULL DEFAULT 0\r
);\r
\r
CREATE TABLE drugs (\r
  id                     TEXT PRIMARY KEY,\r
  generic_name           TEXT NOT NULL,\r
  generic_name_ar        TEXT,\r
  active_ingredient      TEXT NOT NULL,\r
  pharmacological_class  TEXT,\r
  category_id            TEXT REFERENCES drug_categories(id) ON DELETE SET NULL,\r
  mechanism_ar           TEXT, mechanism_en           TEXT,\r
  therapeutic_uses_ar    TEXT, therapeutic_uses_en    TEXT,\r
  contraindications_ar   TEXT, contraindications_en   TEXT,\r
  side_effects_ar        TEXT, side_effects_en        TEXT,\r
  adverse_reactions_ar   TEXT, adverse_reactions_en   TEXT,\r
  toxicity_ar            TEXT, toxicity_en            TEXT,\r
  pregnancy_safety       TEXT CHECK (pregnancy_safety IS NULL OR pregnancy_safety IN ('safe','caution','avoid','contraindicated','unknown')),\r
  pregnancy_notes        TEXT,\r
  lactation_safety       TEXT CHECK (lactation_safety IS NULL OR lactation_safety IN ('safe','caution','avoid','contraindicated','unknown')),\r
  lactation_notes        TEXT,\r
  storage_ar             TEXT, storage_en             TEXT,\r
  precautions_ar         TEXT, precautions_en         TEXT,\r
  -- monograph sections in the order of a standard drug handbook (filled by the content admins; additive, nullable)\r
  prescriber_highlights_ar TEXT, prescriber_highlights_en TEXT,\r
  pharmacokinetics_ar    TEXT, pharmacokinetics_en    TEXT,\r
  overdose_ar            TEXT, overdose_en            TEXT,\r
  lab_considerations_ar  TEXT, lab_considerations_en  TEXT,\r
  monitoring_ar          TEXT, monitoring_en          TEXT,\r
  client_info_ar         TEXT, client_info_en         TEXT,\r
  chemistry_ar           TEXT, chemistry_en           TEXT,\r
  compatibility_ar       TEXT, compatibility_en       TEXT,\r
  is_high_alert          INTEGER NOT NULL DEFAULT 0 CHECK (is_high_alert IN (0,1)),\r
  is_controlled          INTEGER NOT NULL DEFAULT 0 CHECK (is_controlled IN (0,1)),\r
  is_antimicrobial       INTEGER NOT NULL DEFAULT 0 CHECK (is_antimicrobial IN (0,1)),\r
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),\r
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),\r
  version          INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),\r
  reviewed_by      TEXT REFERENCES users(id),\r
  last_reviewed_at TEXT,\r
  created_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),\r
  updated_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),\r
  CHECK (status <> 'published' OR (is_demo = 0 AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL))\r
);\r
CREATE INDEX idx_drugs_category ON drugs(category_id);\r
CREATE INDEX idx_drugs_generic ON drugs(generic_name COLLATE NOCASE);\r
\r
-- Brand names / manufacturers (one drug -> many brands).\r
CREATE TABLE drug_brands (\r
  id           TEXT PRIMARY KEY,\r
  drug_id      TEXT NOT NULL REFERENCES drugs(id) ON DELETE CASCADE,\r
  brand_name   TEXT NOT NULL,\r
  manufacturer TEXT,\r
  country      TEXT,\r
  UNIQUE (drug_id, brand_name, manufacturer)\r
);\r
CREATE INDEX idx_brands_name ON drug_brands(brand_name COLLATE NOCASE);\r
\r
-- Per-species regulatory / usage status.\r
CREATE TABLE drug_species (\r
  drug_id         TEXT NOT NULL REFERENCES drugs(id) ON DELETE CASCADE,\r
  species_id      TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,\r
  approval_status TEXT NOT NULL DEFAULT 'unknown' CHECK (approval_status IN ('approved','extra_label','prohibited','not_recommended','unknown')),\r
  notes_ar        TEXT,\r
  notes_en        TEXT,\r
  PRIMARY KEY (drug_id, species_id)\r
);\r
CREATE INDEX idx_drug_species_sp ON drug_species(species_id);\r
\r
-- Product strength = strength_value strength_unit per per_value per_unit\r
-- e.g. 50 mg per 1 mL, 250 mg per 1 tablet, 10 g per 100 g powder.\r
CREATE TABLE drug_formulations (\r
  id             TEXT PRIMARY KEY,\r
  drug_id        TEXT NOT NULL REFERENCES drugs(id) ON DELETE CASCADE,\r
  brand_id       TEXT REFERENCES drug_brands(id) ON DELETE SET NULL,\r
  dosage_form    TEXT NOT NULL CHECK (dosage_form IN ('tablet','chewable_tablet','capsule','injection','oral_solution','oral_suspension','oral_paste','powder','water_soluble_powder','premix','bolus','topical','spot_on','pour_on','spray','ophthalmic','otic','intramammary','intrauterine','implant','other')),\r
  strength_value REAL NOT NULL CHECK (strength_value > 0),\r
  strength_unit  TEXT NOT NULL CHECK (strength_unit IN ('mg','mcg','g','IU','mL','%')),\r
  per_value      REAL NOT NULL DEFAULT 1 CHECK (per_value > 0),\r
  per_unit       TEXT NOT NULL CHECK (per_unit IN ('mL','tablet','capsule','g','kg','dose','sachet','bolus','tube','L')),\r
  is_scored      INTEGER CHECK (is_scored IS NULL OR is_scored IN (0,1)),\r
  routes         TEXT,\r
  notes          TEXT\r
);\r
CREATE INDEX idx_form_drug ON drug_formulations(drug_id);\r
\r
-- THE species-specific dose table. species_id is mandatory.\r
CREATE TABLE drug_doses (\r
  id                   TEXT PRIMARY KEY,\r
  drug_id              TEXT NOT NULL REFERENCES drugs(id) ON DELETE CASCADE,\r
  species_id           TEXT NOT NULL REFERENCES species(id) ON DELETE RESTRICT,\r
  group_id             TEXT REFERENCES animal_groups(id) ON DELETE RESTRICT,\r
  breed_id             TEXT REFERENCES breeds(id) ON DELETE RESTRICT,\r
  age_group            TEXT CHECK (age_group IS NULL OR age_group IN ('neonate','juvenile','adult','geriatric','any')),\r
  disease_id           TEXT REFERENCES diseases(id) ON DELETE SET NULL,\r
  indication_ar        TEXT,\r
  indication_en        TEXT NOT NULL,\r
  dose_min             REAL NOT NULL CHECK (dose_min > 0),\r
  dose_max             REAL CHECK (dose_max IS NULL OR dose_max >= dose_min),\r
  dose_unit            TEXT NOT NULL CHECK (dose_unit IN ('mg/kg','mcg/kg','g/kg','IU/kg','mL/kg','mg/kg/day','mcg/kg/min','mg/animal','mL/animal','IU/animal','mg/L water','g/L water','mL/L water','mg/kg feed','g/tonne feed','ppm feed')),\r
  route                TEXT NOT NULL CHECK (route IN ('PO','IV','IM','SC','IO','IN','IT','topical','intramammary','intrauterine','ophthalmic','otic','inhalation','rectal','drinking_water','feed','transdermal','other')),\r
  frequency_ar         TEXT,\r
  frequency_en         TEXT,\r
  interval_hours       REAL CHECK (interval_hours IS NULL OR interval_hours > 0),\r
  duration_ar          TEXT,\r
  duration_en          TEXT,\r
  duration_days_min    REAL CHECK (duration_days_min IS NULL OR duration_days_min > 0),\r
  duration_days_max    REAL CHECK (duration_days_max IS NULL OR duration_days_max >= duration_days_min),\r
  max_dose_value       REAL CHECK (max_dose_value IS NULL OR max_dose_value > 0),\r
  max_dose_unit        TEXT,\r
  max_dose_basis       TEXT CHECK (max_dose_basis IS NULL OR max_dose_basis IN ('per_administration','per_day','per_course')),\r
  contraindications_ar TEXT, contraindications_en TEXT,\r
  precautions_ar       TEXT, precautions_en       TEXT,\r
  withdrawal_meat_days REAL CHECK (withdrawal_meat_days IS NULL OR withdrawal_meat_days >= 0),\r
  withdrawal_milk_hours REAL CHECK (withdrawal_milk_hours IS NULL OR withdrawal_milk_hours >= 0),\r
  withdrawal_eggs_days REAL CHECK (withdrawal_eggs_days IS NULL OR withdrawal_eggs_days >= 0),\r
  withdrawal_notes     TEXT,\r
  reference_id         TEXT REFERENCES scientific_references(id) ON DELETE RESTRICT,\r
  reference_page       TEXT,\r
  evidence_level       TEXT NOT NULL DEFAULT 'insufficient' CHECK (evidence_level IN ('high','moderate','low','insufficient')),\r
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),\r
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),\r
  version          INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),\r
  reviewed_by      TEXT REFERENCES users(id),\r
  last_reviewed_at TEXT,\r
  created_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),\r
  updated_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),\r
  -- book-extracted doses: flagged when conflicting / incomplete; the verbatim source text is kept\r
  needs_review         INTEGER NOT NULL DEFAULT 0 CHECK (needs_review IN (0,1)),\r
  review_note          TEXT,\r
  source_quote         TEXT,\r
  -- a published dose needs a reference, a reviewer and a review date\r
  CHECK (status <> 'published' OR (is_demo = 0 AND reference_id IS NOT NULL AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL)),\r
  -- an extracted dose must say which book page it came from, and quote it\r
  CHECK (status <> 'extracted' OR (is_demo = 0 AND reference_id IS NOT NULL AND reference_page IS NOT NULL AND source_quote IS NOT NULL)),\r
  CHECK (max_dose_value IS NULL OR (max_dose_unit IS NOT NULL AND max_dose_basis IS NOT NULL))\r
);\r
CREATE INDEX idx_doses_drug_species ON drug_doses(drug_id, species_id, status);\r
CREATE INDEX idx_doses_species ON drug_doses(species_id);\r
\r
-- group / breed on a dose must belong to the dose's species\r
CREATE TRIGGER trg_dose_group_species\r
BEFORE INSERT ON drug_doses\r
WHEN (NEW.group_id IS NOT NULL AND (SELECT species_id FROM animal_groups WHERE id = NEW.group_id) <> NEW.species_id)\r
  OR (NEW.breed_id IS NOT NULL AND (SELECT species_id FROM breeds WHERE id = NEW.breed_id) <> NEW.species_id)\r
BEGIN\r
  SELECT RAISE(ABORT, 'drug_doses: group/breed belongs to a different species');\r
END;\r
\r
-- species that require group selection (e.g. birds) must have a group on every dose\r
CREATE TRIGGER trg_dose_requires_group\r
BEFORE INSERT ON drug_doses\r
WHEN NEW.group_id IS NULL\r
 AND (SELECT requires_group_selection FROM species WHERE id = NEW.species_id) = 1\r
BEGIN\r
  SELECT RAISE(ABORT, 'drug_doses: this species requires an animal group');\r
END;\r
\r
-- food-producing species: a published dose must state withdrawal information\r
CREATE TRIGGER trg_dose_withdrawal_food_animals\r
BEFORE UPDATE OF status ON drug_doses\r
WHEN NEW.status = 'published'\r
 AND (SELECT is_food_producing FROM species WHERE id = NEW.species_id) = 1\r
 AND NEW.withdrawal_meat_days IS NULL AND NEW.withdrawal_milk_hours IS NULL\r
 AND NEW.withdrawal_eggs_days IS NULL AND NEW.withdrawal_notes IS NULL\r
BEGIN\r
  SELECT RAISE(ABORT, 'drug_doses: withdrawal information required for food-producing species');\r
END;\r
\r
CREATE TRIGGER trg_dose_withdrawal_food_animals_ins\r
BEFORE INSERT ON drug_doses\r
WHEN NEW.status = 'published'\r
 AND (SELECT is_food_producing FROM species WHERE id = NEW.species_id) = 1\r
 AND NEW.withdrawal_meat_days IS NULL AND NEW.withdrawal_milk_hours IS NULL\r
 AND NEW.withdrawal_eggs_days IS NULL AND NEW.withdrawal_notes IS NULL\r
BEGIN\r
  SELECT RAISE(ABORT, 'drug_doses: withdrawal information required for food-producing species');\r
END;\r
\r
CREATE TABLE drug_warnings (\r
  id           TEXT PRIMARY KEY,\r
  drug_id      TEXT NOT NULL REFERENCES drugs(id) ON DELETE CASCADE,\r
  species_id   TEXT REFERENCES species(id) ON DELETE CASCADE,   -- NULL = applies to the drug in general\r
  warning_type TEXT NOT NULL CHECK (warning_type IN ('boxed','high_alert','species_toxicity','contraindication','withdrawal','regulatory','other')),\r
  severity     TEXT NOT NULL CHECK (severity IN ('critical','high','moderate','info')),\r
  text_ar      TEXT,\r
  text_en      TEXT NOT NULL,\r
  reference_id TEXT REFERENCES scientific_references(id),\r
  is_demo      INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1))\r
);\r
CREATE INDEX idx_warn_drug ON drug_warnings(drug_id, species_id);\r
\r
-- Pairs are stored once, canonical order (drug_a_id < drug_b_id).\r
-- Absence of a row NEVER means "safe" — the engine reports "no data".\r
CREATE TABLE drug_interactions (\r
  id               TEXT PRIMARY KEY,\r
  drug_a_id        TEXT NOT NULL REFERENCES drugs(id) ON DELETE CASCADE,\r
  drug_b_id        TEXT NOT NULL REFERENCES drugs(id) ON DELETE CASCADE,\r
  interaction_type TEXT CHECK (interaction_type IS NULL OR interaction_type IN ('pharmacokinetic','pharmacodynamic','physicochemical','unknown')),\r
  mechanism_ar     TEXT, mechanism_en     TEXT,\r
  clinical_effect_ar TEXT, clinical_effect_en TEXT NOT NULL,\r
  severity         TEXT NOT NULL CHECK (severity IN ('major','moderate','minor','unknown')),\r
  species_scope    TEXT NOT NULL DEFAULT 'specific' CHECK (species_scope IN ('all','specific')),\r
  recommendation_ar TEXT, recommendation_en TEXT,\r
  alternatives_ar  TEXT, alternatives_en  TEXT,\r
  reference_id     TEXT REFERENCES scientific_references(id),\r
  evidence_level   TEXT NOT NULL DEFAULT 'insufficient' CHECK (evidence_level IN ('high','moderate','low','insufficient')),\r
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),\r
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),\r
  version          INTEGER NOT NULL DEFAULT 1,\r
  reviewed_by      TEXT REFERENCES users(id),\r
  last_reviewed_at TEXT,\r
  CHECK (drug_a_id < drug_b_id),\r
  CHECK (status <> 'published' OR (is_demo = 0 AND reference_id IS NOT NULL AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL)),\r
  UNIQUE (drug_a_id, drug_b_id)\r
);\r
CREATE INDEX idx_inter_b ON drug_interactions(drug_b_id);\r
\r
CREATE TABLE drug_interaction_species (\r
  interaction_id TEXT NOT NULL REFERENCES drug_interactions(id) ON DELETE CASCADE,\r
  species_id     TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,\r
  PRIMARY KEY (interaction_id, species_id)\r
);\r
\r
-- ---------------------------------------------------------------------\r
-- Diagnostic tests and species-specific reference ranges\r
-- ---------------------------------------------------------------------\r
CREATE TABLE diagnostic_tests (\r
  id                  TEXT PRIMARY KEY,\r
  code                TEXT NOT NULL UNIQUE,\r
  category            TEXT NOT NULL CHECK (category IN ('cbc','chemistry','liver','kidney','electrolytes','blood_gas','urinalysis','fecal','culture','sensitivity','pcr','serology','imaging','cytology','histopathology','other')),\r
  name_ar             TEXT NOT NULL,\r
  name_en             TEXT NOT NULL,\r
  purpose_ar          TEXT, purpose_en          TEXT,\r
  sample_type         TEXT,\r
  sample_collection_ar TEXT, sample_collection_en TEXT,\r
  preparation_ar      TEXT, preparation_en      TEXT,\r
  interpretation_ar   TEXT, interpretation_en   TEXT,\r
  significance_ar     TEXT, significance_en     TEXT,\r
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),\r
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),\r
  reviewed_by      TEXT REFERENCES users(id),\r
  last_reviewed_at TEXT,\r
  CHECK (status <> 'published' OR (is_demo = 0 AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL))\r
);\r
\r
CREATE TABLE reference_ranges (\r
  id           TEXT PRIMARY KEY,\r
  test_id      TEXT NOT NULL REFERENCES diagnostic_tests(id) ON DELETE CASCADE,\r
  analyte      TEXT NOT NULL,\r
  species_id   TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,  -- never a cross-species range\r
  group_id     TEXT REFERENCES animal_groups(id),\r
  age_group    TEXT,\r
  sample_type  TEXT,\r
  unit         TEXT NOT NULL,\r
  low_value    REAL,\r
  high_value   REAL,\r
  laboratory   TEXT,\r
  method       TEXT,\r
  reference_id TEXT REFERENCES scientific_references(id),\r
  is_demo      INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),\r
  CHECK (low_value IS NOT NULL OR high_value IS NOT NULL),\r
  CHECK (low_value IS NULL OR high_value IS NULL OR high_value >= low_value)\r
);\r
CREATE INDEX idx_rr_test_species ON reference_ranges(test_id, species_id);\r
\r
CREATE TABLE disease_tests (\r
  disease_id TEXT NOT NULL REFERENCES diseases(id) ON DELETE CASCADE,\r
  test_id    TEXT NOT NULL REFERENCES diagnostic_tests(id) ON DELETE CASCADE,\r
  species_id TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,\r
  purpose    TEXT CHECK (purpose IS NULL OR purpose IN ('screening','confirmation','monitoring','prognosis')),\r
  PRIMARY KEY (disease_id, test_id, species_id)\r
);\r
\r
-- ---------------------------------------------------------------------\r
-- Treatment protocols\r
-- ---------------------------------------------------------------------\r
CREATE TABLE treatment_protocols (\r
  id                       TEXT PRIMARY KEY,\r
  name_ar                  TEXT NOT NULL,\r
  name_en                  TEXT NOT NULL,\r
  species_id               TEXT NOT NULL REFERENCES species(id) ON DELETE RESTRICT,\r
  group_id                 TEXT REFERENCES animal_groups(id),\r
  disease_id               TEXT REFERENCES diseases(id) ON DELETE SET NULL,\r
  clinical_condition_ar    TEXT, clinical_condition_en    TEXT,\r
  diagnostic_requirements_ar TEXT, diagnostic_requirements_en TEXT,\r
  supportive_therapy_ar    TEXT, supportive_therapy_en    TEXT,\r
  monitoring_ar            TEXT, monitoring_en            TEXT,\r
  contraindications_ar     TEXT, contraindications_en     TEXT,\r
  withdrawal_notes         TEXT,\r
  reference_id             TEXT REFERENCES scientific_references(id),\r
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),\r
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),\r
  version          INTEGER NOT NULL DEFAULT 1,\r
  reviewed_by      TEXT REFERENCES users(id),\r
  last_reviewed_at TEXT,\r
  CHECK (status <> 'published' OR (is_demo = 0 AND reference_id IS NOT NULL AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL))\r
);\r
CREATE INDEX idx_proto_species ON treatment_protocols(species_id, disease_id);\r
\r
CREATE TABLE protocol_drugs (\r
  id          INTEGER PRIMARY KEY AUTOINCREMENT,\r
  protocol_id TEXT NOT NULL REFERENCES treatment_protocols(id) ON DELETE CASCADE,\r
  drug_id     TEXT NOT NULL REFERENCES drugs(id) ON DELETE RESTRICT,\r
  dose_id     TEXT REFERENCES drug_doses(id) ON DELETE RESTRICT,\r
  sequence    INTEGER NOT NULL DEFAULT 1,\r
  role        TEXT NOT NULL DEFAULT 'first_line' CHECK (role IN ('first_line','alternative','adjunct','supportive')),\r
  notes_ar    TEXT,\r
  notes_en    TEXT,\r
  UNIQUE (protocol_id, drug_id, sequence)\r
);\r
\r
-- the dose used in a protocol must be for the protocol's species and drug\r
CREATE TRIGGER trg_protocol_dose_match\r
BEFORE INSERT ON protocol_drugs\r
WHEN NEW.dose_id IS NOT NULL AND (\r
  (SELECT species_id FROM drug_doses WHERE id = NEW.dose_id) <> (SELECT species_id FROM treatment_protocols WHERE id = NEW.protocol_id)\r
  OR (SELECT drug_id FROM drug_doses WHERE id = NEW.dose_id) <> NEW.drug_id)\r
BEGIN\r
  SELECT RAISE(ABORT, 'protocol_drugs: dose does not match protocol species or drug');\r
END;\r
\r
-- ---------------------------------------------------------------------\r
-- Emergency drugs and emergency cases\r
-- ---------------------------------------------------------------------\r
CREATE TABLE emergency_drugs (\r
  id                 TEXT PRIMARY KEY,\r
  drug_id            TEXT NOT NULL REFERENCES drugs(id) ON DELETE CASCADE,\r
  species_id         TEXT NOT NULL REFERENCES species(id) ON DELETE RESTRICT,\r
  category           TEXT NOT NULL CHECK (category IN ('cardiovascular','respiratory','anaphylaxis','seizures','shock','cardiac_arrest','poisoning','severe_pain','hypoglycemia','emergency_obstetrics','severe_dehydration')),\r
  dose_id            TEXT REFERENCES drug_doses(id) ON DELETE RESTRICT,\r
  indication_ar      TEXT, indication_en      TEXT NOT NULL,\r
  monitoring_ar      TEXT, monitoring_en      TEXT,\r
  adverse_effects_ar TEXT, adverse_effects_en TEXT,\r
  antidote_drug_id   TEXT REFERENCES drugs(id),\r
  reference_id       TEXT REFERENCES scientific_references(id),\r
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),\r
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),\r
  reviewed_by      TEXT REFERENCES users(id),\r
  last_reviewed_at TEXT,\r
  CHECK (status <> 'published' OR (is_demo = 0 AND reference_id IS NOT NULL AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL))\r
);\r
CREATE INDEX idx_emdrug_cat ON emergency_drugs(category, species_id);\r
\r
-- an emergency drug's dose must be for the same species and the same drug\r
CREATE TRIGGER trg_emergency_drug_dose_match\r
BEFORE INSERT ON emergency_drugs\r
WHEN NEW.dose_id IS NOT NULL AND (\r
  (SELECT species_id FROM drug_doses WHERE id = NEW.dose_id) <> NEW.species_id\r
  OR (SELECT drug_id FROM drug_doses WHERE id = NEW.dose_id) <> NEW.drug_id)\r
BEGIN\r
  SELECT RAISE(ABORT, 'emergency_drugs: dose does not match species or drug');\r
END;\r
\r
CREATE TABLE emergency_cases (\r
  id                   TEXT PRIMARY KEY,\r
  code                 TEXT NOT NULL UNIQUE,\r
  name_ar              TEXT NOT NULL,\r
  name_en              TEXT NOT NULL,\r
  definition_ar        TEXT, definition_en        TEXT,\r
  warning_signs_ar     TEXT, warning_signs_en     TEXT,\r
  referral_criteria_ar TEXT, referral_criteria_en TEXT,\r
  complications_ar     TEXT, complications_en     TEXT,\r
  reference_id         TEXT REFERENCES scientific_references(id),\r
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),\r
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),\r
  reviewed_by      TEXT REFERENCES users(id),\r
  last_reviewed_at TEXT,\r
  CHECK (status <> 'published' OR (is_demo = 0 AND reference_id IS NOT NULL AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL))\r
);\r
\r
CREATE TABLE emergency_case_species (\r
  case_id    TEXT NOT NULL REFERENCES emergency_cases(id) ON DELETE CASCADE,\r
  species_id TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,\r
  PRIMARY KEY (case_id, species_id)\r
);\r
\r
-- Ordered steps, by life-saving priority (priority 1 = first).\r
CREATE TABLE emergency_case_steps (\r
  id         INTEGER PRIMARY KEY AUTOINCREMENT,\r
  case_id    TEXT NOT NULL REFERENCES emergency_cases(id) ON DELETE CASCADE,\r
  species_id TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,\r
  phase      TEXT NOT NULL CHECK (phase IN ('initial_assessment','stabilization','diagnostics','differential','treatment','drug_protocol','monitoring')),\r
  priority   INTEGER NOT NULL CHECK (priority >= 1),\r
  text_ar    TEXT,\r
  text_en    TEXT NOT NULL,\r
  dose_id    TEXT REFERENCES drug_doses(id),\r
  UNIQUE (case_id, species_id, priority)\r
);\r
\r
-- a step's dose must be for the step's species, and the case must cover that species\r
CREATE TRIGGER trg_emergency_step_match\r
BEFORE INSERT ON emergency_case_steps\r
WHEN (NEW.dose_id IS NOT NULL AND (SELECT species_id FROM drug_doses WHERE id = NEW.dose_id) <> NEW.species_id)\r
  OR NOT EXISTS (SELECT 1 FROM emergency_case_species WHERE case_id = NEW.case_id AND species_id = NEW.species_id)\r
BEGIN\r
  SELECT RAISE(ABORT, 'emergency_case_steps: species/dose mismatch');\r
END;\r
\r
-- ---------------------------------------------------------------------\r
-- Toxicology\r
-- ---------------------------------------------------------------------\r
CREATE TABLE toxic_agents (\r
  id               TEXT PRIMARY KEY,\r
  name_ar          TEXT NOT NULL,\r
  name_en          TEXT NOT NULL,\r
  category         TEXT NOT NULL CHECK (category IN ('drug','chemical','pesticide','plant','food','heavy_metal','household','mycotoxin','rodenticide','environmental')),\r
  mechanism_ar     TEXT, mechanism_en     TEXT,\r
  clinical_signs_ar TEXT, clinical_signs_en TEXT,\r
  diagnosis_ar     TEXT, diagnosis_en     TEXT,\r
  treatment_ar     TEXT, treatment_en     TEXT,\r
  supportive_ar    TEXT, supportive_en    TEXT,\r
  prognosis_ar     TEXT, prognosis_en     TEXT,\r
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),\r
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),\r
  reviewed_by      TEXT REFERENCES users(id),\r
  last_reviewed_at TEXT,\r
  CHECK (status <> 'published' OR (is_demo = 0 AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL))\r
);\r
\r
CREATE TABLE toxic_agent_species (\r
  agent_id         TEXT NOT NULL REFERENCES toxic_agents(id) ON DELETE CASCADE,\r
  species_id       TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,\r
  susceptibility   TEXT NOT NULL DEFAULT 'unknown' CHECK (susceptibility IN ('high','moderate','low','unknown')),\r
  toxic_dose_text  TEXT,\r
  toxic_dose_value REAL CHECK (toxic_dose_value IS NULL OR toxic_dose_value > 0),\r
  toxic_dose_unit  TEXT,\r
  reference_id     TEXT REFERENCES scientific_references(id),\r
  PRIMARY KEY (agent_id, species_id),\r
  -- a toxic dose may only be stored with its source\r
  CHECK ((toxic_dose_value IS NULL AND toxic_dose_text IS NULL) OR reference_id IS NOT NULL)\r
);\r
\r
CREATE TABLE antidotes (\r
  id             TEXT PRIMARY KEY,\r
  toxic_agent_id TEXT NOT NULL REFERENCES toxic_agents(id) ON DELETE CASCADE,\r
  drug_id        TEXT REFERENCES drugs(id),\r
  name_ar        TEXT,\r
  name_en        TEXT NOT NULL,\r
  notes_ar       TEXT,\r
  notes_en       TEXT,\r
  reference_id   TEXT REFERENCES scientific_references(id)\r
);\r
\r
-- ---------------------------------------------------------------------\r
-- Vaccination\r
-- ---------------------------------------------------------------------\r
CREATE TABLE vaccination_protocols (\r
  id                TEXT PRIMARY KEY,\r
  species_id        TEXT NOT NULL REFERENCES species(id) ON DELETE RESTRICT,\r
  group_id          TEXT REFERENCES animal_groups(id),\r
  vaccine_name      TEXT NOT NULL,\r
  disease_id        TEXT REFERENCES diseases(id),\r
  disease_text      TEXT,\r
  age_text_ar       TEXT, age_text_en TEXT,\r
  age_min_days      INTEGER CHECK (age_min_days IS NULL OR age_min_days >= 0),\r
  dose_text         TEXT,\r
  route             TEXT,\r
  schedule_ar       TEXT, schedule_en       TEXT,\r
  booster_ar        TEXT, booster_en        TEXT,\r
  storage_ar        TEXT, storage_en        TEXT,\r
  contraindications_ar TEXT, contraindications_en TEXT,\r
  manufacturer      TEXT,\r
  manufacturer_instructions TEXT,\r
  region_note       TEXT,              -- epidemiological region the schedule applies to\r
  reference_id      TEXT REFERENCES scientific_references(id),\r
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),\r
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),\r
  reviewed_by      TEXT REFERENCES users(id),\r
  last_reviewed_at TEXT,\r
  CHECK (status <> 'published' OR (is_demo = 0 AND reference_id IS NOT NULL AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL))\r
);\r
CREATE INDEX idx_vacc_species ON vaccination_protocols(species_id, group_id);\r
\r
-- ---------------------------------------------------------------------\r
-- Offline full-text search index (FTS4; rebuilt when content changes)\r
-- Text is stored Arabic-normalised (see src/db/normalize.ts).\r
-- ---------------------------------------------------------------------\r
CREATE VIRTUAL TABLE search_index USING fts4(\r
  entity_type,     -- drug | disease | species | category | toxic_agent | test | emergency_case\r
  entity_id,\r
  species_ids,     -- space separated, e.g. "sp_cat sp_dog"\r
  title,\r
  body,\r
  notindexed=entity_type, notindexed=entity_id, notindexed=species_ids,\r
  tokenize=unicode61\r
);\r
\r
-- Publicly visible views: only published records, or clearly-flagged demo data.\r
-- =====================================================================\r
-- Schema 3 — Book Center: extra text from additional sources, clinical\r
-- cases, surgery. Extracted rows always cite a book page.\r
-- =====================================================================\r
-- What another source says about a field that already has a value: kept\r
-- side by side (never overwritten), each with its book, chapter and page.\r
CREATE TABLE entity_source_notes (\r
  id            TEXT PRIMARY KEY,\r
  entity_type   TEXT NOT NULL,\r
  entity_id     TEXT NOT NULL,\r
  field         TEXT NOT NULL,\r
  text_en       TEXT,\r
  text_ar       TEXT,\r
  reference_id  TEXT NOT NULL REFERENCES scientific_references(id) ON DELETE RESTRICT,\r
  page          TEXT,\r
  chapter       TEXT,\r
  quote         TEXT,\r
  created_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),\r
  CHECK (text_en IS NOT NULL OR text_ar IS NOT NULL)\r
);\r
CREATE INDEX idx_source_notes_entity ON entity_source_notes(entity_type, entity_id);\r
\r
CREATE TABLE clinical_cases (\r
  id                 TEXT PRIMARY KEY,\r
  code               TEXT NOT NULL UNIQUE,\r
  title_ar           TEXT,\r
  title_en           TEXT NOT NULL,\r
  species_id         TEXT NOT NULL REFERENCES species(id) ON DELETE RESTRICT,\r
  age_text           TEXT,\r
  sex                TEXT CHECK (sex IS NULL OR sex IN ('male','female','male_neutered','female_spayed','unknown')),\r
  chief_complaint_ar TEXT, chief_complaint_en TEXT,\r
  history_ar         TEXT, history_en         TEXT,\r
  examination_ar     TEXT, examination_en     TEXT,\r
  diagnosis_ar       TEXT, diagnosis_en       TEXT,\r
  differentials_ar   TEXT, differentials_en   TEXT,\r
  treatment_ar       TEXT, treatment_en       TEXT,\r
  response_ar        TEXT, response_en        TEXT,\r
  outcome_ar         TEXT, outcome_en         TEXT,\r
  disease_id         TEXT REFERENCES diseases(id) ON DELETE SET NULL,\r
  reference_id       TEXT REFERENCES scientific_references(id) ON DELETE RESTRICT,\r
  reference_page     TEXT,\r
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),\r
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),\r
  reviewed_by      TEXT REFERENCES users(id),\r
  last_reviewed_at TEXT,\r
  created_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),\r
  updated_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),\r
  CHECK (status <> 'published' OR (is_demo = 0 AND reference_id IS NOT NULL AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL)),\r
  CHECK (status <> 'extracted' OR (is_demo = 0 AND reference_id IS NOT NULL AND reference_page IS NOT NULL))\r
);\r
CREATE INDEX idx_clinical_cases_species ON clinical_cases(species_id);\r
\r
CREATE TABLE surgical_procedures (\r
  id                    TEXT PRIMARY KEY,\r
  code                  TEXT NOT NULL UNIQUE,\r
  name_ar               TEXT,\r
  name_en               TEXT NOT NULL,\r
  indications_ar        TEXT, indications_en        TEXT,\r
  preparation_ar        TEXT, preparation_en        TEXT,\r
  anesthesia_ar         TEXT, anesthesia_en         TEXT,\r
  instruments_ar        TEXT, instruments_en        TEXT,\r
  steps_ar              TEXT, steps_en              TEXT,\r
  complications_ar      TEXT, complications_en      TEXT,\r
  postoperative_care_ar TEXT, postoperative_care_en TEXT,\r
  reference_id          TEXT REFERENCES scientific_references(id) ON DELETE RESTRICT,\r
  reference_page        TEXT,\r
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),\r
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),\r
  reviewed_by      TEXT REFERENCES users(id),\r
  last_reviewed_at TEXT,\r
  created_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),\r
  updated_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),\r
  CHECK (status <> 'published' OR (is_demo = 0 AND reference_id IS NOT NULL AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL)),\r
  CHECK (status <> 'extracted' OR (is_demo = 0 AND reference_id IS NOT NULL AND reference_page IS NOT NULL))\r
);\r
CREATE TABLE surgical_procedure_species (\r
  procedure_id TEXT NOT NULL REFERENCES surgical_procedures(id) ON DELETE CASCADE,\r
  species_id   TEXT NOT NULL REFERENCES species(id) ON DELETE RESTRICT,\r
  PRIMARY KEY (procedure_id, species_id)\r
);\r
\r
CREATE VIEW v_visible_doses AS\r
  SELECT * FROM drug_doses WHERE status IN ('published','extracted') OR is_demo = 1;\r
CREATE VIEW v_visible_drugs AS\r
  SELECT * FROM drugs WHERE status IN ('published','extracted') OR is_demo = 1;\r
CREATE VIEW v_visible_diseases AS\r
  SELECT * FROM diseases WHERE status IN ('published','extracted') OR is_demo = 1;\r
`;const Fn=/[ؐ-ًؚ-ٰٟۖ-ۭ]/g,Mn=/ـ/g,Pn=/[٠-٩]/g,Hn=/[۰-۹]/g;function Kn(i){return i?i.normalize("NFKC").replace(Fn,"").replace(Mn,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(Pn,u=>String(u.charCodeAt(0)-1632)).replace(Hn,u=>String(u.charCodeAt(0)-1776)).toLowerCase():""}function Bn(i){return Kn(i).split(/[^\p{L}\p{N}]+/u).filter(u=>u.length>0)}function K(...i){const u=Bn(i.filter(Boolean).join(" ")),d=[];for(const c of u){const N=/^(?:[وبلفك])?ال(.{2,})$/u.exec(c);N&&d.push(N[1])}return[...u,...d].join(" ")}const Ur=["roles","users","scientific_references","species","animal_groups","breeds","disease_categories","diseases","disease_species","symptoms","disease_symptoms","differential_diagnoses","drug_categories","drugs","drug_brands","drug_species","drug_formulations","drug_doses","drug_warnings","drug_interactions","drug_interaction_species","diagnostic_tests","reference_ranges","disease_tests","treatment_protocols","protocol_drugs","emergency_drugs","emergency_cases","emergency_case_species","emergency_case_steps","toxic_agents","toxic_agent_species","antidotes","vaccination_protocols","clinical_cases","surgical_procedures","surgical_procedure_species","entity_source_notes","entity_references","record_versions"];class Pe extends Error{constructor(u,d=[]){super(u),this.details=d}}function wr(i,u){var c;const d=i.exec(`PRAGMA table_info("${u}")`);return new Set((((c=d[0])==null?void 0:c.values)??[]).map(N=>String(N[1])))}function Gn(i,u,d){const c=[];u.format!=="vetref-content"&&c.push("format: not a vetref content package"),u.schema_version!==d&&c.push(`schema_version ${u.schema_version} != app schema ${d}`),(!Number.isInteger(u.content_version)||u.content_version<1)&&c.push("content_version must be a positive integer");const N=new Set(Ur);for(const[T,L]of Object.entries(u.tables)){if(!N.has(T)){c.push(`unknown table: ${T}`);continue}if(!Array.isArray(L)){c.push(`${T}: rows must be an array`);continue}const I=wr(i,T),g=new Set;L.forEach((o,b)=>{for(const h of Object.keys(o))!I.has(h)&&o[h]!==null&&o[h]!==void 0&&c.push(`${T}[${b}]: unknown column "${h}"`);I.has("id")&&typeof o.id=="string"&&(g.has(o.id)&&c.push(`${T}: duplicate id "${o.id}"`),g.add(o.id))})}return c}function xn(i,u,d){const c=wr(i,u);for(const N of d){const T=Object.keys(N).filter(I=>N[I]!==void 0&&c.has(I)),L=`INSERT INTO "${u}" (${T.map(I=>`"${I}"`).join(",")}) VALUES (${T.map(()=>"?").join(",")})`;i.run(L,T.map(I=>N[I]))}}function Yn(i,u,d,c){const N=new i.Database;N.exec(u),N.exec("PRAGMA foreign_keys = ON;");const T=Gn(N,d,c);if(T.length)throw N.close(),new Pe("Content package failed validation",T);N.exec("BEGIN");try{for(const I of Ur){const g=d.tables[I];if(g!=null&&g.length)try{xn(N,I,g)}catch(o){throw new Pe(`Insert failed in ${I}`,[o.message])}}N.run("INSERT INTO database_versions (version, schema_version, released_at, is_demo, notes_ar, notes_en) VALUES (?,?,?,?,?,?)",[d.content_version,d.schema_version,d.released_at,d.is_demo?1:0,d.notes_ar??null,d.notes_en??null]);const L=N.exec("PRAGMA foreign_key_check");if(L.length&&L[0].values.length)throw new Pe("Foreign key check failed",L[0].values.map(I=>I.join(" | ")));tr(N),N.exec("COMMIT")}catch(L){throw N.exec("ROLLBACK"),N.close(),L}return N}function Qr(i,u,d=[]){const c=i.prepare(u);c.bind(d);const N=[];for(;c.step();)N.push(c.getAsObject());return c.free(),N}const Wn={species:{type:"species",idOf:i=>i.id},animal_groups:{type:"group",idOf:i=>i.id},disease_categories:{type:"category",idOf:i=>i.id},drugs:{type:"drug",idOf:i=>i.id},drug_brands:{type:"drug",idOf:i=>i.drug_id},drug_species:{type:"drug",idOf:i=>i.drug_id},drug_doses:{type:"drug",idOf:i=>i.drug_id},diseases:{type:"disease",idOf:i=>i.id},disease_species:{type:"disease",idOf:i=>i.disease_id},disease_symptoms:{type:"disease",idOf:i=>i.disease_id},emergency_cases:{type:"emergency_case",idOf:i=>i.id},emergency_case_species:{type:"emergency_case",idOf:i=>i.case_id},toxic_agents:{type:"toxic_agent",idOf:i=>i.id},toxic_agent_species:{type:"toxic_agent",idOf:i=>i.agent_id},clinical_cases:{type:"clinical_case",idOf:i=>i.id},surgical_procedures:{type:"surgery",idOf:i=>i.id},surgical_procedure_species:{type:"surgery",idOf:i=>i.procedure_id}},kn=new Set(["roles","users","scientific_references","breeds","drug_formulations","drug_warnings","drug_interactions","drug_interaction_species","diagnostic_tests","reference_ranges","disease_tests","treatment_protocols","protocol_drugs","emergency_drugs","emergency_case_steps","antidotes","vaccination_protocols","entity_source_notes","entity_references","record_versions","differential_diagnoses"]);function qn(i,u){const d=new Map;for(const{table:c,row:N}of u){if(kn.has(c))continue;const T=Wn[c],L=T==null?void 0:T.idOf(N);if(!T||typeof L!="string"){tr(i);return}d.has(T.type)||d.set(T.type,new Set),d.get(T.type).add(L)}d.size&&tr(i,d)}function tr(i,u){if(!u)i.exec("DELETE FROM search_index");else{const T=i.prepare("DELETE FROM search_index WHERE entity_type = ? AND entity_id = ?");for(const[L,I]of u)for(const g of I)T.run([L,g]);T.free()}const d=i.prepare("INSERT INTO search_index (entity_type, entity_id, species_ids, title, body) VALUES (?,?,?,?,?)"),c=(T,L,I,g,o)=>d.run([T,L,I,g,o]),N=(T,L,I)=>{if(!u)return Qr(T,L);const g=u.get(I);return g!=null&&g.size?Qr(T,`SELECT * FROM (${L}) WHERE id IN (SELECT value FROM json_each(?))`,[JSON.stringify([...g])]):[]};for(const T of N(i,"SELECT * FROM species WHERE is_active = 1","species"))c("species",T.id,T.id,K(T.name_ar,T.name_en,T.code),K(T.scientific_name));for(const T of N(i,"SELECT * FROM animal_groups","group"))c("group",T.id,T.species_id,K(T.name_ar,T.name_en),"");for(const T of N(i,"SELECT * FROM disease_categories","category"))c("category",T.id,T.species_id,K(T.name_ar,T.name_en),"");for(const T of N(i,`
      SELECT d.*, (SELECT group_concat(brand_name || ' ' || COALESCE(manufacturer,''), ' ') FROM drug_brands b WHERE b.drug_id = d.id) AS brands,
             (SELECT group_concat(DISTINCT species_id) FROM (SELECT species_id FROM drug_species WHERE drug_id = d.id UNION SELECT species_id FROM v_visible_doses WHERE drug_id = d.id)) AS sp,
             c.name_ar AS cat_ar, c.name_en AS cat_en
      FROM v_visible_drugs d LEFT JOIN drug_categories c ON c.id = d.category_id`,"drug"))c("drug",T.id,String(T.sp??"").replace(/,/g," "),K(T.generic_name,T.generic_name_ar,T.brands),K(T.active_ingredient,T.pharmacological_class,T.cat_ar,T.cat_en,T.therapeutic_uses_ar,T.therapeutic_uses_en,T.mechanism_ar,T.mechanism_en));for(const T of N(i,`
      SELECT d.*, (SELECT group_concat(DISTINCT species_id) FROM disease_species WHERE disease_id = d.id) AS sp,
             (SELECT group_concat(s.name_ar || ' ' || s.name_en, ' ') FROM disease_symptoms x JOIN symptoms s ON s.id = x.symptom_id WHERE x.disease_id = d.id) AS symptoms,
             (SELECT group_concat(c.name_ar || ' ' || c.name_en, ' ') FROM disease_species x JOIN disease_categories c ON c.id = x.category_id WHERE x.disease_id = d.id) AS sections
      FROM v_visible_diseases d`,"disease"))c("disease",T.id,String(T.sp??"").replace(/,/g," "),K(T.common_name_ar,T.common_name_en,T.scientific_name),K(T.causative_organism,T.organism_type,T.symptoms,T.sections,T.clinical_signs_ar,T.clinical_signs_en,T.definition_ar,T.definition_en,T.etiology_ar,T.etiology_en,T.transmission_ar,T.transmission_en));for(const T of N(i,`
      SELECT c.*, (SELECT group_concat(species_id, ' ') FROM emergency_case_species WHERE case_id = c.id) AS sp
      FROM emergency_cases c WHERE c.status IN ('published','extracted') OR c.is_demo = 1`,"emergency_case"))c("emergency_case",T.id,String(T.sp??""),K(T.name_ar,T.name_en,T.code),K(T.definition_ar,T.definition_en,T.warning_signs_ar,T.warning_signs_en));for(const T of N(i,`
      SELECT a.*, (SELECT group_concat(species_id, ' ') FROM toxic_agent_species WHERE agent_id = a.id) AS sp
      FROM toxic_agents a WHERE a.status IN ('published','extracted') OR a.is_demo = 1`,"toxic_agent"))c("toxic_agent",T.id,String(T.sp??""),K(T.name_ar,T.name_en),K(T.category,T.mechanism_ar,T.mechanism_en,T.clinical_signs_ar,T.clinical_signs_en));for(const T of N(i,"SELECT * FROM clinical_cases WHERE status IN ('published','extracted') OR is_demo = 1","clinical_case"))c("clinical_case",T.id,String(T.species_id),K(T.title_ar,T.title_en),K(T.chief_complaint_ar,T.chief_complaint_en,T.diagnosis_ar,T.diagnosis_en,T.treatment_ar,T.treatment_en));for(const T of N(i,`
      SELECT p.*, (SELECT group_concat(species_id, ' ') FROM surgical_procedure_species WHERE procedure_id = p.id) AS sp
      FROM surgical_procedures p WHERE p.status IN ('published','extracted') OR p.is_demo = 1`,"surgery"))c("surgery",T.id,String(T.sp??""),K(T.name_ar,T.name_en),K(T.indications_ar,T.indications_en,T.steps_ar,T.steps_en));d.free()}const Vn={drugs:["prescriber_highlights","pharmacokinetics","overdose","lab_considerations","monitoring","client_info","chemistry","compatibility"].flatMap(i=>[`${i}_ar`,`${i}_en`])};new Set(Object.values(Vn).flat());class He extends Error{constructor(u){super(u),this.code=u}}function $n(i,u){let d;try{d=JSON.parse(new TextDecoder().decode(i))}catch{throw new He("bad_package")}if((d==null?void 0:d.format)!=="vetref-content")throw new He("bad_package");if(d.content_version!==u.content_version||d.schema_version!==u.schema_version)throw new He("version_mismatch");return d}const jn=["search_index","entity_references","entity_source_notes"],Zn=new Set(["id","status","species_id","drug_id","generic_name","common_name_en","name_en","title_en","vaccine_name"]),he=i=>/^[a-z][a-z0-9_]{0,62}$/.test(i),j=(i,u,d=[])=>{const c=i.prepare(u);c.bind(d);const N=[];for(;c.step();)N.push(c.getAsObject());return c.free(),N};function zn(i){const u=j(i,"SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'").map(c=>String(c.name)),d=[];for(const c of u){if(!he(c))continue;const N=j(i,`PRAGMA table_info("${c}")`),T=new Map(N.map(I=>[String(I.name),Number(I.notnull)===1||Number(I.pk)>0])),L=N.some(I=>I.name==="id");for(const I of j(i,`PRAGMA foreign_key_list("${c}")`))d.push({child:c,col:String(I.from),parent:String(I.table),notnull:!!T.get(String(I.from)),childHasId:L})}return d}function Xr(i,u,d,c,N=0){if(!d.length||N>6||!he(u))return 0;let T=0;const L=d.map(()=>"?").join(",");for(const I of c.filter(g=>g.parent===u))I.notnull?(I.childHasId&&(T+=Xr(i,I.child,j(i,`SELECT id FROM "${I.child}" WHERE "${I.col}" IN (${L})`,d).map(g=>String(g.id)),c,N+1)),i.run(`DELETE FROM "${I.child}" WHERE "${I.col}" IN (${L})`,d),T+=i.getRowsModified()):i.run(`UPDATE "${I.child}" SET "${I.col}" = NULL WHERE "${I.col}" IN (${L})`,d);for(const I of jn)try{i.run(`DELETE FROM "${I}" WHERE entity_id IN (${L})`,d)}catch{}return i.run(`DELETE FROM "${u}" WHERE id IN (${L})`,d),T+=i.getRowsModified(),T}function Dr(i,u){const d=u.filter(T=>!T.undone&&he(T.table_name));if(!d.length)return 0;const c=zn(i);let N=0;i.exec("PRAGMA foreign_keys = OFF;");try{i.exec("BEGIN");for(const T of d)if(j(i,"SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?",[T.table_name]).length)if(T.field){if(!he(T.field)||Zn.has(T.field))continue;const L=j(i,`PRAGMA table_info("${T.table_name}")`).find(I=>I.name===T.field);if(!L||Number(L.notnull)===1)continue;i.run(`UPDATE "${T.table_name}" SET "${T.field}" = NULL WHERE id = ? AND "${T.field}" IS NOT NULL`,[T.row_id]),N+=i.getRowsModified()}else N+=Xr(i,T.table_name,[T.row_id],c);i.exec("COMMIT")}catch(T){throw i.exec("ROLLBACK"),T}finally{i.exec("PRAGMA foreign_keys = ON;")}return N}function Jn(i){const u=j(i,"SELECT is_demo FROM database_versions ORDER BY version DESC LIMIT 1")[0];if(!u||Number(u.is_demo)===1)return 0;const d=j(i,"SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'").map(o=>String(o.name)).filter(he),c=new Map(d.map(o=>[o,new Set(j(i,`PRAGMA foreign_key_list("${o}")`).map(b=>String(b.table)).filter(b=>b!==o))])),N=[],T=new Set(d);for(;T.size;){const o=[...T].filter(h=>![...T].some(B=>{var P;return B!==h&&((P=c.get(B))==null?void 0:P.has(h))})),b=o.length?o:[...T];for(const h of b)N.push(h),T.delete(h);if(!o.length)break}const L=[],I=[];for(const o of N){const b=j(i,`PRAGMA table_info("${o}")`).map(h=>String(h.name));if(b.includes("is_demo"))if(b.includes("id"))for(const h of j(i,`SELECT id FROM "${o}" WHERE is_demo = 1`))L.push({id:0,table_name:o,row_id:String(h.id)});else I.push(o)}let g=L.length?Dr(i,L):0;for(const o of I)i.run(`DELETE FROM "${o}" WHERE is_demo = 1`),g+=i.getRowsModified();return g}const vr=i=>/^[a-z][a-z0-9_]{0,62}$/.test(i),Fr=(i,u,d=[])=>{const c=i.prepare(u);c.bind(d);const N=[];for(;c.step();)N.push(c.getAsObject());return c.free(),N};function et(i,u){var T;const d=rt(u);if(!d.length)return 0;let c=0;const N=[];i.exec("PRAGMA foreign_keys = ON;"),i.exec("BEGIN");try{for(const L of d){const I=Fr(i,`PRAGMA table_info("${L.table_name}")`);if(!I.length)continue;const g=new Set(I.map(h=>String(h.name))),o=I.filter(h=>Number(h.pk)>0).sort((h,B)=>Number(h.pk)-Number(B.pk)).map(h=>String(h.name)),b={};for(const[h,B]of Object.entries(L.row_data))g.has(h)&&vr(h)&&(b[h]=B===void 0?null:B);if(!(!o.length||o.some(h=>b[h]===void 0||b[h]===null))){i.exec("SAVEPOINT up");try{(T=L.reviewer)!=null&&T.id&&g.has("reviewed_by")&&b.reviewed_by===L.reviewer.id&&i.run("INSERT OR IGNORE INTO users (id, email, display_name, role_id) VALUES (?, ?, ?, 'medical_reviewer')",[L.reviewer.id,`${L.reviewer.id}@users.local`,L.reviewer.display_name||L.reviewer.id]);const h=o.map(W=>`"${W}" = ?`).join(" AND "),B=Fr(i,`SELECT * FROM "${L.table_name}" WHERE ${h}`,o.map(W=>b[W]))[0],P=Object.keys(b);if(B){const W=P.filter($=>!o.includes($)&&JSON.stringify(B[$]??null)!==JSON.stringify(b[$]??null));W.length&&(i.run(`UPDATE "${L.table_name}" SET ${W.map($=>`"${$}" = ?`).join(", ")} WHERE ${h}`,[...W.map($=>b[$]),...o.map($=>b[$])]),c++,N.push({table:L.table_name,row:{...B,...b}}))}else i.run(`INSERT INTO "${L.table_name}" (${P.map(W=>`"${W}"`).join(",")}) VALUES (${P.map(()=>"?").join(",")})`,P.map(W=>b[W])),c++,N.push({table:L.table_name,row:b});i.exec("RELEASE up")}catch(h){i.exec("ROLLBACK TO up"),i.exec("RELEASE up"),console.warn("upsert skipped",L.table_name,L.row_key,h.message)}}}i.exec("COMMIT")}catch(L){throw i.exec("ROLLBACK"),L}if(c)try{qn(i,N)}catch(L){console.warn("search index",L)}return c}function rt(i){const u=i.filter(c=>!c.undone&&vr(c.table_name)&&c.row_data&&typeof c.row_data=="object").sort((c,N)=>(c.id??Number.MAX_SAFE_INTEGER)-(N.id??Number.MAX_SAFE_INTEGER)),d=new Map;return u.forEach((c,N)=>{const T=c.row_key?`${c.table_name}\0${c.row_key}`:`${N}`,L=d.get(T);L&&d.delete(T),d.set(T,L?{...c,row_data:{...L.row_data,...c.row_data}}:c)}),[...d.values()]}const nt=i=>/^[a-z][a-z0-9_]{0,62}$/.test(i),ir=(i,u,d=[])=>{const c=i.prepare(u);c.bind(d);const N=[];for(;c.step();)N.push(c.getAsObject());return c.free(),N},tt=(i,u)=>new Set(ir(i,`PRAGMA table_info("${u}")`).map(d=>String(d.name))),Mr=(i,u)=>ir(i,"SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?",[u]).length>0;function it(i,u){var N,T;const d=u.filter(L=>L&&L.rows&&typeof L.rows=="object").sort((L,I)=>L.id-I.id);if(!d.length)return 0;let c=0;i.exec("BEGIN");try{for(const L of d){const I=L.verified_at,g=((N=L.reviewer)==null?void 0:N.id)||"u_ali_kareem";!L.undone&&Mr(i,"users")&&i.run("INSERT OR IGNORE INTO users (id, email, display_name, role_id) VALUES (?, ?, ?, 'medical_reviewer')",[g,`${g}@users.local`,((T=L.reviewer)==null?void 0:T.display_name)||g]);for(const[o,b]of Object.entries(L.rows)){if(!nt(o)||!Array.isArray(b)||!Mr(i,o))continue;const h=tt(i,o);if(!h.has("status")||!h.has("reviewed_by")||!h.has("last_reviewed_at")||!L.undone&&!h.has("is_demo"))continue;const B=ir(i,L.undone?`SELECT id FROM "${o}" WHERE id IN (SELECT value FROM json_each(?)) AND status = 'published' AND reviewed_by = ? AND last_reviewed_at = ?`:`SELECT id FROM "${o}" WHERE id IN (SELECT value FROM json_each(?)) AND status = 'extracted' AND is_demo = 0`,L.undone?[JSON.stringify(b.filter(P=>typeof P=="string")),g,I]:[JSON.stringify(b.filter(P=>typeof P=="string"))]).map(P=>String(P.id));for(const P of B){i.exec("SAVEPOINT v");try{L.undone?i.run(`UPDATE "${o}" SET status = 'extracted', reviewed_by = NULL, last_reviewed_at = NULL
                       WHERE id = ? AND status = 'published' AND reviewed_by = ? AND last_reviewed_at = ?`,[P,g,I]):i.run(`UPDATE "${o}" SET status = 'published', reviewed_by = ?, last_reviewed_at = ? WHERE id = ? AND status = 'extracted' AND is_demo = 0`,[g,I,P]),c+=i.getRowsModified(),i.exec("RELEASE v")}catch{i.exec("ROLLBACK TO v"),i.exec("RELEASE v")}}}}i.exec("COMMIT")}catch(L){throw i.exec("ROLLBACK"),L}return c}const Et=2;function st(i){const u=JSON.stringify([Et,i.upserts,i.verifications,i.deletions]);let d=2166136261;for(let c=0;c<u.length;c++)d^=u.charCodeAt(c),d=Math.imul(d,16777619);return d>>>1||1}function Tt(i){var u;try{return Number(((u=i.exec("PRAGMA user_version")[0])==null?void 0:u.values[0][0])??0)}catch{return 0}}function _t(i,u){const d=st(u);if(Tt(i)===d)return 0;let c=0;try{c+=Jn(i)}catch(N){console.warn("sample records",N)}try{c+=et(i,u.upserts)}catch(N){console.warn("published records",N)}try{c+=it(i,u.verifications)}catch(N){console.warn("verifications",N)}try{c+=Dr(i,u.deletions)}catch(N){console.warn("deletions",N)}try{i.exec(`PRAGMA user_version = ${d}`)}catch{}return c}const Er=(i,u=[])=>self.postMessage(i,u);self.onmessage=async i=>{const{bytes:u,expected:d,schemaVersion:c,lists:N}=i.data;let T;try{T=await Xn({locateFile:()=>new URL(Dn,self.location.href).href})}catch(L){Er({ok:!1,invalid:!1,name:"engine",message:String((L==null?void 0:L.message)??L)});return}try{const L=Yn(T,vn,$n(u,d),c);_t(L,N);const I=L.export();L.close(),Er({ok:!0,out:I},[I.buffer])}catch(L){const I=L;Er({ok:!1,invalid:!0,name:L instanceof Pe?"ContentPackageError":L instanceof He?"UpdateError":"Error",message:String((I==null?void 0:I.message)??L),details:I==null?void 0:I.details})}}})();
