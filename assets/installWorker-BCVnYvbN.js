var Li=Object.defineProperty;var Ni=(Le,z,fe)=>z in Le?Li(Le,z,{enumerable:!0,configurable:!0,writable:!0,value:fe}):Le[z]=fe;var de=(Le,z,fe)=>Ni(Le,typeof z!="symbol"?z+"":z,fe);(function(){"use strict";function Le(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var z={exports:{}};(function(i,u){var d=void 0,c=function(N){return d||(d=new Promise(function(T,L){var At,mt;var I=typeof N<"u"?N:{},g=I.onAbort;I.onAbort=function(e){L(new Error(e)),g&&g(e)},I.postRun=I.postRun||[],I.postRun.push(function(){T(I)}),i=void 0;var o;o||(o=typeof I<"u"?I:{});var b=!!globalThis.window,h=!!globalThis.WorkerGlobalScope,B={SQLITE_ABORT:4,SQLITE_ABORT_ROLLBACK:516,SQLITE_ACCESS_EXISTS:0,SQLITE_ACCESS_READ:2,SQLITE_ACCESS_READWRITE:1,SQLITE_ALTER_TABLE:26,SQLITE_ANALYZE:28,SQLITE_ANY:5,SQLITE_ATTACH:24,SQLITE_AUTH:23,SQLITE_AUTH_USER:279,SQLITE_BLOB:4,SQLITE_BUSY:5,SQLITE_BUSY_RECOVERY:261,SQLITE_BUSY_SNAPSHOT:517,SQLITE_BUSY_TIMEOUT:773,SQLITE_CANTOPEN:14,SQLITE_CANTOPEN_CONVPATH:1038,SQLITE_CANTOPEN_DIRTYWAL:1294,SQLITE_CANTOPEN_FULLPATH:782,SQLITE_CANTOPEN_ISDIR:526,SQLITE_CANTOPEN_NOTEMPDIR:270,SQLITE_CANTOPEN_SYMLINK:1550,SQLITE_CARRAY_BLOB:4,SQLITE_CARRAY_DOUBLE:2,SQLITE_CARRAY_INT32:0,SQLITE_CARRAY_INT64:1,SQLITE_CARRAY_TEXT:3,SQLITE_CHECKPOINT_FULL:1,SQLITE_CHECKPOINT_NOOP:-1,SQLITE_CHECKPOINT_PASSIVE:0,SQLITE_CHECKPOINT_RESTART:2,SQLITE_CHECKPOINT_TRUNCATE:3,SQLITE_CONFIG_COVERING_INDEX_SCAN:20,SQLITE_CONFIG_GETMALLOC:5,SQLITE_CONFIG_GETMUTEX:11,SQLITE_CONFIG_GETPCACHE:15,SQLITE_CONFIG_GETPCACHE2:19,SQLITE_CONFIG_HEAP:8,SQLITE_CONFIG_LOG:16,SQLITE_CONFIG_LOOKASIDE:13,SQLITE_CONFIG_MALLOC:4,SQLITE_CONFIG_MEMDB_MAXSIZE:29,SQLITE_CONFIG_MEMSTATUS:9,SQLITE_CONFIG_MMAP_SIZE:22,SQLITE_CONFIG_MULTITHREAD:2,SQLITE_CONFIG_MUTEX:10,SQLITE_CONFIG_PAGECACHE:7,SQLITE_CONFIG_PCACHE:14,SQLITE_CONFIG_PCACHE2:18,SQLITE_CONFIG_PCACHE_HDRSZ:24,SQLITE_CONFIG_PMASZ:25,SQLITE_CONFIG_ROWID_IN_VIEW:30,SQLITE_CONFIG_SCRATCH:6,SQLITE_CONFIG_SERIALIZED:3,SQLITE_CONFIG_SINGLETHREAD:1,SQLITE_CONFIG_SMALL_MALLOC:27,SQLITE_CONFIG_SORTERREF_SIZE:28,SQLITE_CONFIG_SQLLOG:21,SQLITE_CONFIG_STMTJRNL_SPILL:26,SQLITE_CONFIG_URI:17,SQLITE_CONFIG_WIN32_HEAPSIZE:23,SQLITE_CONSTRAINT:19,SQLITE_CONSTRAINT_CHECK:275,SQLITE_CONSTRAINT_COMMITHOOK:531,SQLITE_CONSTRAINT_DATATYPE:3091,SQLITE_CONSTRAINT_FOREIGNKEY:787,SQLITE_CONSTRAINT_FUNCTION:1043,SQLITE_CONSTRAINT_NOTNULL:1299,SQLITE_CONSTRAINT_PINNED:2835,SQLITE_CONSTRAINT_PRIMARYKEY:1555,SQLITE_CONSTRAINT_ROWID:2579,SQLITE_CONSTRAINT_TRIGGER:1811,SQLITE_CONSTRAINT_UNIQUE:2067,SQLITE_CONSTRAINT_VTAB:2323,SQLITE_COPY:0,SQLITE_CORRUPT:11,SQLITE_CORRUPT_INDEX:779,SQLITE_CORRUPT_SEQUENCE:523,SQLITE_CORRUPT_VTAB:267,SQLITE_CREATE_INDEX:1,SQLITE_CREATE_TABLE:2,SQLITE_CREATE_TEMP_INDEX:3,SQLITE_CREATE_TEMP_TABLE:4,SQLITE_CREATE_TEMP_TRIGGER:5,SQLITE_CREATE_TEMP_VIEW:6,SQLITE_CREATE_TRIGGER:7,SQLITE_CREATE_VIEW:8,SQLITE_CREATE_VTABLE:29,SQLITE_DBCONFIG_DEFENSIVE:1010,SQLITE_DBCONFIG_DQS_DDL:1014,SQLITE_DBCONFIG_DQS_DML:1013,SQLITE_DBCONFIG_ENABLE_ATTACH_CREATE:1020,SQLITE_DBCONFIG_ENABLE_ATTACH_WRITE:1021,SQLITE_DBCONFIG_ENABLE_COMMENTS:1022,SQLITE_DBCONFIG_ENABLE_FKEY:1002,SQLITE_DBCONFIG_ENABLE_FTS3_TOKENIZER:1004,SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION:1005,SQLITE_DBCONFIG_ENABLE_QPSG:1007,SQLITE_DBCONFIG_ENABLE_TRIGGER:1003,SQLITE_DBCONFIG_ENABLE_VIEW:1015,SQLITE_DBCONFIG_FP_DIGITS:1023,SQLITE_DBCONFIG_LEGACY_ALTER_TABLE:1012,SQLITE_DBCONFIG_LEGACY_FILE_FORMAT:1016,SQLITE_DBCONFIG_LOOKASIDE:1001,SQLITE_DBCONFIG_MAINDBNAME:1e3,SQLITE_DBCONFIG_MAX:1023,SQLITE_DBCONFIG_NO_CKPT_ON_CLOSE:1006,SQLITE_DBCONFIG_RESET_DATABASE:1009,SQLITE_DBCONFIG_REVERSE_SCANORDER:1019,SQLITE_DBCONFIG_STMT_SCANSTATUS:1018,SQLITE_DBCONFIG_TRIGGER_EQP:1008,SQLITE_DBCONFIG_TRUSTED_SCHEMA:1017,SQLITE_DBCONFIG_WRITABLE_SCHEMA:1011,SQLITE_DBSTATUS_CACHE_HIT:7,SQLITE_DBSTATUS_CACHE_MISS:8,SQLITE_DBSTATUS_CACHE_SPILL:12,SQLITE_DBSTATUS_CACHE_USED:1,SQLITE_DBSTATUS_CACHE_USED_SHARED:11,SQLITE_DBSTATUS_CACHE_WRITE:9,SQLITE_DBSTATUS_DEFERRED_FKS:10,SQLITE_DBSTATUS_LOOKASIDE_HIT:4,SQLITE_DBSTATUS_LOOKASIDE_MISS_FULL:6,SQLITE_DBSTATUS_LOOKASIDE_MISS_SIZE:5,SQLITE_DBSTATUS_LOOKASIDE_USED:0,SQLITE_DBSTATUS_MAX:13,SQLITE_DBSTATUS_SCHEMA_USED:2,SQLITE_DBSTATUS_STMT_USED:3,SQLITE_DBSTATUS_TEMPBUF_SPILL:13,SQLITE_DELETE:9,SQLITE_DENY:1,SQLITE_DESERIALIZE_FREEONCLOSE:1,SQLITE_DESERIALIZE_READONLY:4,SQLITE_DESERIALIZE_RESIZEABLE:2,SQLITE_DETACH:25,SQLITE_DETERMINISTIC:2048,SQLITE_DIRECTONLY:524288,SQLITE_DONE:101,SQLITE_DROP_INDEX:10,SQLITE_DROP_TABLE:11,SQLITE_DROP_TEMP_INDEX:12,SQLITE_DROP_TEMP_TABLE:13,SQLITE_DROP_TEMP_TRIGGER:14,SQLITE_DROP_TEMP_VIEW:15,SQLITE_DROP_TRIGGER:16,SQLITE_DROP_VIEW:17,SQLITE_DROP_VTABLE:30,SQLITE_EMPTY:16,SQLITE_ERROR:1,SQLITE_ERROR_KEY:1281,SQLITE_ERROR_MISSING_COLLSEQ:257,SQLITE_ERROR_RESERVESIZE:1025,SQLITE_ERROR_RETRY:513,SQLITE_ERROR_SNAPSHOT:769,SQLITE_ERROR_UNABLE:1537,SQLITE_FAIL:3,SQLITE_FCNTL_BEGIN_ATOMIC_WRITE:31,SQLITE_FCNTL_BLOCK_ON_CONNECT:44,SQLITE_FCNTL_BUSYHANDLER:15,SQLITE_FCNTL_CHUNK_SIZE:6,SQLITE_FCNTL_CKPT_DONE:37,SQLITE_FCNTL_CKPT_START:39,SQLITE_FCNTL_CKSM_FILE:41,SQLITE_FCNTL_COMMIT_ATOMIC_WRITE:32,SQLITE_FCNTL_COMMIT_PHASETWO:22,SQLITE_FCNTL_DATA_VERSION:35,SQLITE_FCNTL_EXTERNAL_READER:40,SQLITE_FCNTL_FILESTAT:45,SQLITE_FCNTL_FILE_POINTER:7,SQLITE_FCNTL_GET_LOCKPROXYFILE:2,SQLITE_FCNTL_HAS_MOVED:20,SQLITE_FCNTL_JOURNAL_POINTER:28,SQLITE_FCNTL_LAST_ERRNO:4,SQLITE_FCNTL_LOCKSTATE:1,SQLITE_FCNTL_LOCK_TIMEOUT:34,SQLITE_FCNTL_MMAP_SIZE:18,SQLITE_FCNTL_NULL_IO:43,SQLITE_FCNTL_OVERWRITE:11,SQLITE_FCNTL_PDB:30,SQLITE_FCNTL_PERSIST_WAL:10,SQLITE_FCNTL_POWERSAFE_OVERWRITE:13,SQLITE_FCNTL_PRAGMA:14,SQLITE_FCNTL_RBU:26,SQLITE_FCNTL_RESERVE_BYTES:38,SQLITE_FCNTL_RESET_CACHE:42,SQLITE_FCNTL_ROLLBACK_ATOMIC_WRITE:33,SQLITE_FCNTL_SET_LOCKPROXYFILE:3,SQLITE_FCNTL_SIZE_HINT:5,SQLITE_FCNTL_SIZE_LIMIT:36,SQLITE_FCNTL_SYNC:21,SQLITE_FCNTL_SYNC_OMITTED:8,SQLITE_FCNTL_TEMPFILENAME:16,SQLITE_FCNTL_TRACE:19,SQLITE_FCNTL_VFSNAME:12,SQLITE_FCNTL_VFS_POINTER:27,SQLITE_FCNTL_WAL_BLOCK:24,SQLITE_FCNTL_WIN32_AV_RETRY:9,SQLITE_FCNTL_WIN32_GET_HANDLE:29,SQLITE_FCNTL_WIN32_SET_HANDLE:23,SQLITE_FCNTL_ZIPVFS:25,SQLITE_FINISH:2,SQLITE_FLOAT:2,SQLITE_FORMAT:24,SQLITE_FULL:13,SQLITE_FUNCTION:31,SQLITE_GET_LOCKPROXYFILE:2,SQLITE_IGNORE:2,SQLITE_INDEX_CONSTRAINT_EQ:2,SQLITE_INDEX_CONSTRAINT_FUNCTION:150,SQLITE_INDEX_CONSTRAINT_GE:32,SQLITE_INDEX_CONSTRAINT_GLOB:66,SQLITE_INDEX_CONSTRAINT_GT:4,SQLITE_INDEX_CONSTRAINT_IS:72,SQLITE_INDEX_CONSTRAINT_ISNOT:69,SQLITE_INDEX_CONSTRAINT_ISNOTNULL:70,SQLITE_INDEX_CONSTRAINT_ISNULL:71,SQLITE_INDEX_CONSTRAINT_LE:8,SQLITE_INDEX_CONSTRAINT_LIKE:65,SQLITE_INDEX_CONSTRAINT_LIMIT:73,SQLITE_INDEX_CONSTRAINT_LT:16,SQLITE_INDEX_CONSTRAINT_MATCH:64,SQLITE_INDEX_CONSTRAINT_NE:68,SQLITE_INDEX_CONSTRAINT_OFFSET:74,SQLITE_INDEX_CONSTRAINT_REGEXP:67,SQLITE_INDEX_SCAN_HEX:2,SQLITE_INDEX_SCAN_UNIQUE:1,SQLITE_INNOCUOUS:2097152,SQLITE_INSERT:18,SQLITE_INTEGER:1,SQLITE_INTERNAL:2,SQLITE_INTERRUPT:9,SQLITE_IOCAP_ATOMIC:1,SQLITE_IOCAP_ATOMIC16K:64,SQLITE_IOCAP_ATOMIC1K:4,SQLITE_IOCAP_ATOMIC2K:8,SQLITE_IOCAP_ATOMIC32K:128,SQLITE_IOCAP_ATOMIC4K:16,SQLITE_IOCAP_ATOMIC512:2,SQLITE_IOCAP_ATOMIC64K:256,SQLITE_IOCAP_ATOMIC8K:32,SQLITE_IOCAP_BATCH_ATOMIC:16384,SQLITE_IOCAP_IMMUTABLE:8192,SQLITE_IOCAP_POWERSAFE_OVERWRITE:4096,SQLITE_IOCAP_SAFE_APPEND:512,SQLITE_IOCAP_SEQUENTIAL:1024,SQLITE_IOCAP_SUBPAGE_READ:32768,SQLITE_IOCAP_UNDELETABLE_WHEN_OPEN:2048,SQLITE_IOERR:10,SQLITE_IOERR_ACCESS:3338,SQLITE_IOERR_AUTH:7178,SQLITE_IOERR_BADKEY:8970,SQLITE_IOERR_BEGIN_ATOMIC:7434,SQLITE_IOERR_BLOCKED:2826,SQLITE_IOERR_CHECKRESERVEDLOCK:3594,SQLITE_IOERR_CLOSE:4106,SQLITE_IOERR_CODEC:9226,SQLITE_IOERR_COMMIT_ATOMIC:7690,SQLITE_IOERR_CONVPATH:6666,SQLITE_IOERR_CORRUPTFS:8458,SQLITE_IOERR_DATA:8202,SQLITE_IOERR_DELETE:2570,SQLITE_IOERR_DELETE_NOENT:5898,SQLITE_IOERR_DIR_CLOSE:4362,SQLITE_IOERR_DIR_FSYNC:1290,SQLITE_IOERR_FSTAT:1802,SQLITE_IOERR_FSYNC:1034,SQLITE_IOERR_GETTEMPPATH:6410,SQLITE_IOERR_IN_PAGE:8714,SQLITE_IOERR_LOCK:3850,SQLITE_IOERR_MMAP:6154,SQLITE_IOERR_NOMEM:3082,SQLITE_IOERR_RDLOCK:2314,SQLITE_IOERR_READ:266,SQLITE_IOERR_ROLLBACK_ATOMIC:7946,SQLITE_IOERR_SEEK:5642,SQLITE_IOERR_SHMLOCK:5130,SQLITE_IOERR_SHMMAP:5386,SQLITE_IOERR_SHMOPEN:4618,SQLITE_IOERR_SHMSIZE:4874,SQLITE_IOERR_SHORT_READ:522,SQLITE_IOERR_TRUNCATE:1546,SQLITE_IOERR_UNLOCK:2058,SQLITE_IOERR_VNODE:6922,SQLITE_IOERR_WRITE:778,SQLITE_LAST_ERRNO:4,SQLITE_LIMIT_ATTACHED:7,SQLITE_LIMIT_COLUMN:2,SQLITE_LIMIT_COMPOUND_SELECT:4,SQLITE_LIMIT_EXPR_DEPTH:3,SQLITE_LIMIT_FUNCTION_ARG:6,SQLITE_LIMIT_LENGTH:0,SQLITE_LIMIT_LIKE_PATTERN_LENGTH:8,SQLITE_LIMIT_PARSER_DEPTH:12,SQLITE_LIMIT_SCHEMA:13,SQLITE_LIMIT_SQL_LENGTH:1,SQLITE_LIMIT_TRIGGER_DEPTH:10,SQLITE_LIMIT_TRIGGER_STEPS:14,SQLITE_LIMIT_VARIABLE_NUMBER:9,SQLITE_LIMIT_VDBE_OP:5,SQLITE_LIMIT_WORKER_THREADS:11,SQLITE_LOCKED:6,SQLITE_LOCKED_SHAREDCACHE:262,SQLITE_LOCKED_VTAB:518,SQLITE_LOCK_EXCLUSIVE:4,SQLITE_LOCK_NONE:0,SQLITE_LOCK_PENDING:3,SQLITE_LOCK_RESERVED:2,SQLITE_LOCK_SHARED:1,SQLITE_MISMATCH:20,SQLITE_MISUSE:21,SQLITE_MUTEX_FAST:0,SQLITE_MUTEX_RECURSIVE:1,SQLITE_MUTEX_STATIC_APP1:8,SQLITE_MUTEX_STATIC_APP2:9,SQLITE_MUTEX_STATIC_APP3:10,SQLITE_MUTEX_STATIC_LRU:6,SQLITE_MUTEX_STATIC_LRU2:7,SQLITE_MUTEX_STATIC_MAIN:2,SQLITE_MUTEX_STATIC_MASTER:2,SQLITE_MUTEX_STATIC_MEM:3,SQLITE_MUTEX_STATIC_MEM2:4,SQLITE_MUTEX_STATIC_OPEN:4,SQLITE_MUTEX_STATIC_PMEM:7,SQLITE_MUTEX_STATIC_PRNG:5,SQLITE_MUTEX_STATIC_VFS1:11,SQLITE_MUTEX_STATIC_VFS2:12,SQLITE_MUTEX_STATIC_VFS3:13,SQLITE_NOLFS:22,SQLITE_NOMEM:7,SQLITE_NOTADB:26,SQLITE_NOTFOUND:12,SQLITE_NOTICE:27,SQLITE_NOTICE_RBU:795,SQLITE_NOTICE_RECOVER_ROLLBACK:539,SQLITE_NOTICE_RECOVER_WAL:283,SQLITE_NULL:5,SQLITE_OK:0,SQLITE_OK_LOAD_PERMANENTLY:256,SQLITE_OK_SYMLINK:512,SQLITE_OPEN_AUTOPROXY:32,SQLITE_OPEN_CREATE:4,SQLITE_OPEN_DELETEONCLOSE:8,SQLITE_OPEN_EXCLUSIVE:16,SQLITE_OPEN_EXRESCODE:33554432,SQLITE_OPEN_FULLMUTEX:65536,SQLITE_OPEN_MAIN_DB:256,SQLITE_OPEN_MAIN_JOURNAL:2048,SQLITE_OPEN_MASTER_JOURNAL:16384,SQLITE_OPEN_MEMORY:128,SQLITE_OPEN_NOFOLLOW:16777216,SQLITE_OPEN_NOMUTEX:32768,SQLITE_OPEN_PRIVATECACHE:262144,SQLITE_OPEN_READONLY:1,SQLITE_OPEN_READWRITE:2,SQLITE_OPEN_SHAREDCACHE:131072,SQLITE_OPEN_SUBJOURNAL:8192,SQLITE_OPEN_SUPER_JOURNAL:16384,SQLITE_OPEN_TEMP_DB:512,SQLITE_OPEN_TEMP_JOURNAL:4096,SQLITE_OPEN_TRANSIENT_DB:1024,SQLITE_OPEN_URI:64,SQLITE_OPEN_WAL:524288,SQLITE_PERM:3,SQLITE_PRAGMA:19,SQLITE_PREPARE_DONT_LOG:16,SQLITE_PREPARE_FROM_DDL:32,SQLITE_PREPARE_NORMALIZE:2,SQLITE_PREPARE_NO_VTAB:4,SQLITE_PREPARE_PERSISTENT:1,SQLITE_PROTOCOL:15,SQLITE_RANGE:25,SQLITE_READ:20,SQLITE_READONLY:8,SQLITE_READONLY_CANTINIT:1288,SQLITE_READONLY_CANTLOCK:520,SQLITE_READONLY_DBMOVED:1032,SQLITE_READONLY_DIRECTORY:1544,SQLITE_READONLY_RECOVERY:264,SQLITE_READONLY_ROLLBACK:776,SQLITE_RECURSIVE:33,SQLITE_REINDEX:27,SQLITE_REPLACE:5,SQLITE_RESULT_SUBTYPE:16777216,SQLITE_ROLLBACK:1,SQLITE_ROW:100,SQLITE_SAVEPOINT:32,SQLITE_SCANSTAT_COMPLEX:1,SQLITE_SCANSTAT_EST:2,SQLITE_SCANSTAT_EXPLAIN:4,SQLITE_SCANSTAT_NAME:3,SQLITE_SCANSTAT_NCYCLE:7,SQLITE_SCANSTAT_NLOOP:0,SQLITE_SCANSTAT_NVISIT:1,SQLITE_SCANSTAT_PARENTID:6,SQLITE_SCANSTAT_SELECTID:5,SQLITE_SCHEMA:17,SQLITE_SELECT:21,SQLITE_SELFORDER1:33554432,SQLITE_SERIALIZE_NOCOPY:1,SQLITE_SETLK_BLOCK_ON_CONNECT:1,SQLITE_SET_LOCKPROXYFILE:3,SQLITE_SHM_EXCLUSIVE:8,SQLITE_SHM_LOCK:2,SQLITE_SHM_NLOCK:8,SQLITE_SHM_SHARED:4,SQLITE_SHM_UNLOCK:1,SQLITE_STATUS_MALLOC_COUNT:9,SQLITE_STATUS_MALLOC_SIZE:5,SQLITE_STATUS_MEMORY_USED:0,SQLITE_STATUS_PAGECACHE_OVERFLOW:2,SQLITE_STATUS_PAGECACHE_SIZE:7,SQLITE_STATUS_PAGECACHE_USED:1,SQLITE_STATUS_PARSER_STACK:6,SQLITE_STATUS_SCRATCH_OVERFLOW:4,SQLITE_STATUS_SCRATCH_SIZE:8,SQLITE_STATUS_SCRATCH_USED:3,SQLITE_STMTSTATUS_AUTOINDEX:3,SQLITE_STMTSTATUS_FILTER_HIT:8,SQLITE_STMTSTATUS_FILTER_MISS:7,SQLITE_STMTSTATUS_FULLSCAN_STEP:1,SQLITE_STMTSTATUS_MEMUSED:99,SQLITE_STMTSTATUS_REPREPARE:5,SQLITE_STMTSTATUS_RUN:6,SQLITE_STMTSTATUS_SORT:2,SQLITE_STMTSTATUS_VM_STEP:4,SQLITE_SUBTYPE:1048576,SQLITE_SYNC_DATAONLY:16,SQLITE_SYNC_FULL:3,SQLITE_SYNC_NORMAL:2,SQLITE_TESTCTRL_ALWAYS:13,SQLITE_TESTCTRL_ASSERT:12,SQLITE_TESTCTRL_ATOF:34,SQLITE_TESTCTRL_BENIGN_MALLOC_HOOKS:10,SQLITE_TESTCTRL_BITVEC_TEST:8,SQLITE_TESTCTRL_BYTEORDER:22,SQLITE_TESTCTRL_EXPLAIN_STMT:19,SQLITE_TESTCTRL_EXTRA_SCHEMA_CHECKS:29,SQLITE_TESTCTRL_FAULT_INSTALL:9,SQLITE_TESTCTRL_FIRST:5,SQLITE_TESTCTRL_FK_NO_ACTION:7,SQLITE_TESTCTRL_GETOPT:16,SQLITE_TESTCTRL_IMPOSTER:25,SQLITE_TESTCTRL_INTERNAL_FUNCTIONS:17,SQLITE_TESTCTRL_ISINIT:23,SQLITE_TESTCTRL_ISKEYWORD:16,SQLITE_TESTCTRL_JSON_SELFCHECK:14,SQLITE_TESTCTRL_LAST:34,SQLITE_TESTCTRL_LOCALTIME_FAULT:18,SQLITE_TESTCTRL_LOGEST:33,SQLITE_TESTCTRL_NEVER_CORRUPT:20,SQLITE_TESTCTRL_ONCE_RESET_THRESHOLD:19,SQLITE_TESTCTRL_OPTIMIZATIONS:15,SQLITE_TESTCTRL_PARSER_COVERAGE:26,SQLITE_TESTCTRL_PENDING_BYTE:11,SQLITE_TESTCTRL_PRNG_RESET:7,SQLITE_TESTCTRL_PRNG_RESTORE:6,SQLITE_TESTCTRL_PRNG_SAVE:5,SQLITE_TESTCTRL_PRNG_SEED:28,SQLITE_TESTCTRL_RESERVE:14,SQLITE_TESTCTRL_RESULT_INTREAL:27,SQLITE_TESTCTRL_SCRATCHMALLOC:17,SQLITE_TESTCTRL_SEEK_COUNT:30,SQLITE_TESTCTRL_SORTER_MMAP:24,SQLITE_TESTCTRL_TRACEFLAGS:31,SQLITE_TESTCTRL_TUNE:32,SQLITE_TESTCTRL_USELONGDOUBLE:34,SQLITE_TESTCTRL_VDBE_COVERAGE:21,SQLITE_TEXT:3,SQLITE_TOOBIG:18,SQLITE_TRACE_CLOSE:8,SQLITE_TRACE_PROFILE:2,SQLITE_TRACE_ROW:4,SQLITE_TRACE_STMT:1,SQLITE_TRANSACTION:22,SQLITE_TXN_NONE:0,SQLITE_TXN_READ:1,SQLITE_TXN_WRITE:2,SQLITE_UPDATE:23,SQLITE_UTF16:4,SQLITE_UTF16BE:3,SQLITE_UTF16LE:2,SQLITE_UTF16_ALIGNED:8,SQLITE_UTF8:1,SQLITE_UTF8_ZT:16,SQLITE_VERSION_NUMBER:3054001,SQLITE_VTAB_CONSTRAINT_SUPPORT:1,SQLITE_VTAB_DIRECTONLY:3,SQLITE_VTAB_INNOCUOUS:2,SQLITE_VTAB_USES_ALL_SCHEMAS:4,SQLITE_WARNING:28,SQLITE_WARNING_AUTOINDEX:284,SQLITE_WIN32_DATA_DIRECTORY_TYPE:1,SQLITE_WIN32_TEMP_DIRECTORY_TYPE:2,SQLITE_XFER:1},P="SQLITE_ABORT SQLITE_ABORT_ROLLBACK SQLITE_AUTH SQLITE_AUTH_USER SQLITE_BUSY SQLITE_BUSY_RECOVERY SQLITE_BUSY_SNAPSHOT SQLITE_BUSY_TIMEOUT SQLITE_CANTOPEN SQLITE_CANTOPEN_CONVPATH SQLITE_CANTOPEN_DIRTYWAL SQLITE_CANTOPEN_FULLPATH SQLITE_CANTOPEN_ISDIR SQLITE_CANTOPEN_NOTEMPDIR SQLITE_CANTOPEN_SYMLINK SQLITE_CONSTRAINT SQLITE_CONSTRAINT_CHECK SQLITE_CONSTRAINT_COMMITHOOK SQLITE_CONSTRAINT_DATATYPE SQLITE_CONSTRAINT_FOREIGNKEY SQLITE_CONSTRAINT_FUNCTION SQLITE_CONSTRAINT_NOTNULL SQLITE_CONSTRAINT_PINNED SQLITE_CONSTRAINT_PRIMARYKEY SQLITE_CONSTRAINT_ROWID SQLITE_CONSTRAINT_TRIGGER SQLITE_CONSTRAINT_UNIQUE SQLITE_CONSTRAINT_VTAB SQLITE_CORRUPT SQLITE_CORRUPT_INDEX SQLITE_CORRUPT_SEQUENCE SQLITE_CORRUPT_VTAB SQLITE_DONE SQLITE_EMPTY SQLITE_ERROR SQLITE_ERROR_KEY SQLITE_ERROR_MISSING_COLLSEQ SQLITE_ERROR_RESERVESIZE SQLITE_ERROR_RETRY SQLITE_ERROR_SNAPSHOT SQLITE_ERROR_UNABLE SQLITE_FORMAT SQLITE_FULL SQLITE_INTERNAL SQLITE_INTERRUPT SQLITE_IOERR SQLITE_IOERR_ACCESS SQLITE_IOERR_AUTH SQLITE_IOERR_BADKEY SQLITE_IOERR_BEGIN_ATOMIC SQLITE_IOERR_BLOCKED SQLITE_IOERR_CHECKRESERVEDLOCK SQLITE_IOERR_CLOSE SQLITE_IOERR_CODEC SQLITE_IOERR_COMMIT_ATOMIC SQLITE_IOERR_CONVPATH SQLITE_IOERR_CORRUPTFS SQLITE_IOERR_DATA SQLITE_IOERR_DELETE SQLITE_IOERR_DELETE_NOENT SQLITE_IOERR_DIR_CLOSE SQLITE_IOERR_DIR_FSYNC SQLITE_IOERR_FSTAT SQLITE_IOERR_FSYNC SQLITE_IOERR_GETTEMPPATH SQLITE_IOERR_IN_PAGE SQLITE_IOERR_LOCK SQLITE_IOERR_MMAP SQLITE_IOERR_NOMEM SQLITE_IOERR_RDLOCK SQLITE_IOERR_READ SQLITE_IOERR_ROLLBACK_ATOMIC SQLITE_IOERR_SEEK SQLITE_IOERR_SHMLOCK SQLITE_IOERR_SHMMAP SQLITE_IOERR_SHMOPEN SQLITE_IOERR_SHMSIZE SQLITE_IOERR_SHORT_READ SQLITE_IOERR_TRUNCATE SQLITE_IOERR_UNLOCK SQLITE_IOERR_VNODE SQLITE_IOERR_WRITE SQLITE_LOCKED SQLITE_LOCKED_SHAREDCACHE SQLITE_LOCKED_VTAB SQLITE_MISMATCH SQLITE_MISUSE SQLITE_NOLFS SQLITE_NOMEM SQLITE_NOTADB SQLITE_NOTFOUND SQLITE_NOTICE SQLITE_NOTICE_RBU SQLITE_NOTICE_RECOVER_ROLLBACK SQLITE_NOTICE_RECOVER_WAL SQLITE_PERM SQLITE_PROTOCOL SQLITE_RANGE SQLITE_READONLY SQLITE_READONLY_CANTINIT SQLITE_READONLY_CANTLOCK SQLITE_READONLY_DBMOVED SQLITE_READONLY_DIRECTORY SQLITE_READONLY_RECOVERY SQLITE_READONLY_ROLLBACK SQLITE_ROW SQLITE_SCHEMA SQLITE_TOOBIG SQLITE_WARNING SQLITE_WARNING_AUTOINDEX".split(" ");o.onRuntimeInitialized=function(){function e(E,a){Qt(E,a instanceof Error?a.message:String(a),-1)}function n(E,a){switch(typeof a){case"boolean":ai(E,a?1:0);break;case"number":Ti(E,a);break;case"string":_i(E,a,te(a),-1);break;case"object":if(a===null)wt(E);else if(a.length!=null){var f=en(a.length);D.set(a,f),oi(E,f,a.length,-1),Se(f)}else Qt(E,"Wrong API use : tried to return a value of an unknown type ("+a+").",-1);break;default:wt(E)}}function r(E,a){for(var f=[],C=0;C<E;C+=1){var A=re(a+4*C,"i32"),y=ri(A);if(y===1||y===2)A=si(A);else if(y===3)y=Ut(A),A=ii(A),A=X(A,y,!0);else if(y===4){y=A,A=Ut(y),y=Ei(y);for(var U=new Uint8Array(A),G=0;G<A;G+=1)U[G]=D[y+G];A=U}else A=null;f.push(A)}return f}function t(E,a){this.Xa=E,this.db=a,this.Va=1,this.Hb=[]}function s(E,a){if(this.db=a,this.xb=Ce(E),this.xb===null)throw Error("Unable to allocate memory for the SQL string");this.Cb=this.xb,this.ib=this.Nb=null}function _(E){this.filename="dbfile_"+(4294967295*Math.random()>>>0),E!=null&&It(this.filename,E),this.handleError(ae(this.filename,p)),this.db=re(p,"i32"),Q&&ci(this.db),this.Eb={},this.eb=new Map}function l(E,a){return E.replace(/[A-Z]/g,function(f){return f.toLowerCase()})+":"+a}function O(E){E.forEach(Je)}var Q=o.useOldExtensionFunctions!==!1,p=le(4),R=o.cwrap,H={};P.forEach(function(E){H[B[E]]=E});var ae=R("sqlite3_open","number",["string","number"]),Fe=R("sqlite3_close_v2","number",["number"]),tn=R("sqlite3_backup_init","number",["number","string","number","string"]),Me=R("sqlite3_backup_step","number",["number","number"]),Re=R("sqlite3_backup_finish","number",["number"]),rn=R("sqlite3_exec","number",["number","number","number","number","number"]),ne=R("sqlite3_changes","number",["number"]),Pr=R("sqlite3_sql","string",["number"]),Hr=R("sqlite3_normalized_sql","string",["number"]),wn=R("sqlite3_prepare_v2","number",["number","number","number","number","number"]),Kr=R("sqlite3_bind_text","number",["number","number","number","number","number"]),ht=R("sqlite3_bind_blob","number",["number","number","number","number","number"]),Br=R("sqlite3_bind_double","number",["number","number","number"]),xr=R("sqlite3_bind_int","number",["number","number","number"]),gt=R("sqlite3_bind_int64","number",["number","number","number"]),Gr=typeof R("sqlite3_memory_used","number",[])()=="bigint",Yr=R("sqlite3_bind_parameter_index","number",["number","string"]),Wr=R("sqlite3_step","number",["number"]),me=R("sqlite3_errmsg","string",["number"]),kr=R("sqlite3_extended_errcode","number",["number"]),qr=R("sqlite3_column_count","number",["number"]),Vr=R("sqlite3_data_count","number",["number"]),$r=R("sqlite3_column_double","number",["number","number"]),jr=R("sqlite3_column_text","number",["number","number"]),Zr=R("sqlite3_column_blob","number",["number","number"]),bt=R("sqlite3_column_bytes","number",["number","number"]),zr=R("sqlite3_column_type","number",["number","number"]),Jr=R("sqlite3_column_name","string",["number","number"]),ei=R("sqlite3_reset","number",["number"]),ni=R("sqlite3_clear_bindings","number",["number"]),ti=R("sqlite3_finalize","number",["number"]),yt=R("sqlite3_create_function_v2","number","number string number number number number number number number".split(" ")),ri=R("sqlite3_value_type","number",["number"]),Ut=R("sqlite3_value_bytes","number",["number"]),ii=R("sqlite3_value_text","number",["number"]),Ei=R("sqlite3_value_blob","number",["number"]),si=R("sqlite3_value_double","number",["number"]),Ti=R("sqlite3_result_double","",["number","number"]),wt=R("sqlite3_result_null","",["number"]),_i=R("sqlite3_result_text","",["number","string","number","number"]),oi=R("sqlite3_result_blob","",["number","number","number","number"]),ai=R("sqlite3_result_int","",["number","number"]),Qt=R("sqlite3_result_error","",["number","string","number"]),vt=R("sqlite3_aggregate_context","number",["number","number"]),ci=R("RegisterExtensionFunctions","number",["number"]),Xt=R("sqlite3_update_hook","number",["number","number","number"]);t.prototype.bind=function(E){if(!this.Xa)throw"Statement closed";return this.reset(),Array.isArray(E)?this.ec(E):E!=null&&typeof E=="object"?this.fc(E):!0},t.prototype.step=function(){if(!this.Xa)throw"Statement closed";this.Va=1;var E=Wr(this.Xa);switch(E){case 100:return!0;case 101:return!1;default:throw this.db.handleError(E)}},t.prototype.Wb=function(E){return E==null&&(E=this.Va,this.Va+=1),$r(this.Xa,E)},t.prototype.tc=function(E){if(E==null&&(E=this.Va,this.Va+=1),typeof BigInt!="function")throw Error("BigInt is not supported");return BigInt(this.Xb(E))},t.prototype.Xb=function(E){E==null&&(E=this.Va,this.Va+=1);var a=jr(this.Xa,E);return E=bt(this.Xa,E),X(a,E,!0)},t.prototype.getBlob=function(E){E==null&&(E=this.Va,this.Va+=1);var a=bt(this.Xa,E);E=Zr(this.Xa,E);for(var f=new Uint8Array(a),C=0;C<a;C+=1)f[C]=D[E+C];return f},t.prototype.get=function(E,a){a=a||{},E!=null&&this.bind(E)&&this.step(),E=[];for(var f=Vr(this.Xa),C=0;C<f;C+=1)switch(zr(this.Xa,C)){case 1:var A=a.useBigInt?this.tc(C):this.Wb(C);E.push(A);break;case 2:E.push(this.Wb(C));break;case 3:E.push(this.Xb(C));break;case 4:E.push(this.getBlob(C));break;default:E.push(null)}return E},t.prototype.Lb=function(){for(var E=[],a=qr(this.Xa),f=0;f<a;f+=1)E.push(Jr(this.Xa,f));return E},t.prototype.Vb=function(E,a){var f=this.get(E,a);return E=this.Lb(),Object.fromEntries(E.map(function(C,A){return[C,f[A]]}))},t.prototype.xc=function(){return Pr(this.Xa)},t.prototype.uc=function(){return Hr(this.Xa)},t.prototype.run=function(E){return E!=null&&this.bind(E),this.step(),this.reset()},t.prototype.jc=function(E,a){a==null&&(a=this.Va,this.Va+=1);var f=Ce(E);this.Hb.push(f),this.db.handleError(Kr(this.Xa,a,f,te(E),0))},t.prototype.dc=function(E,a){a==null&&(a=this.Va,this.Va+=1);var f=en(E.length);D.set(E,f),this.Hb.push(f),this.db.handleError(ht(this.Xa,a,f,E.length,0))},t.prototype.Rb=function(E,a){a==null&&(a=this.Va,this.Va+=1),this.db.handleError((E===(E|0)?xr:Br)(this.Xa,a,E))},t.prototype.cc=function(E,a){if(a==null&&(a=this.Va,this.Va+=1),BigInt.asIntN(64,E)!==E)throw new RangeError("BigInt value is out of range for a 64-bit integer: "+E);E=Gr?gt(this.Xa,a,E):gt(this.Xa,a,Number(BigInt.asIntN(32,E)),Number(E>>BigInt(32))),this.db.handleError(E)},t.prototype.hc=function(E){E==null&&(E=this.Va,this.Va+=1),ht(this.Xa,E,0,0,0)},t.prototype.Sb=function(E,a){switch(a==null&&(a=this.Va,this.Va+=1),typeof E){case"string":this.jc(E,a);return;case"number":this.Rb(E,a);return;case"bigint":this.cc(E,a);return;case"boolean":this.Rb(E+0,a);return;case"object":if(E===null){this.hc(a);return}if(E.length!=null){this.dc(E,a);return}}throw"Wrong API use : tried to bind a value of an unknown type ("+E+")."},t.prototype.fc=function(E){var a=this;return Object.keys(E).forEach(function(f){var C=Yr(a.Xa,f);C!==0&&a.Sb(E[f],C)}),!0},t.prototype.ec=function(E){for(var a=0;a<E.length;a+=1)this.Sb(E[a],a+1);return!0},t.prototype.reset=function(){return this.Kb(),ni(this.Xa)===0&&ei(this.Xa)===0},t.prototype.Kb=function(){for(var E;(E=this.Hb.pop())!==void 0;)Se(E)},t.prototype.mb=function(){this.Kb();var E=ti(this.Xa)===0;return delete this.db.Eb[this.Xa],this.Xa=0,E},s.prototype.next=function(){if(this.xb===null)return{done:!0};if(this.ib!==null&&(this.ib.mb(),this.ib=null),!this.db.db)throw this.yb(),Error("Database closed");var E=De(),a=le(4);Qe(p),Qe(a);try{this.db.handleError(wn(this.db.db,this.Cb,-1,p,a)),this.Cb=re(a,"i32");var f=re(p,"i32");return f===0?(this.yb(),{done:!0}):(this.ib=new t(f,this.db),this.db.Eb[f]=this.ib,{value:this.ib,done:!1})}catch(C){throw this.Nb=X(this.Cb),this.yb(),C}finally{Xe(E)}},s.prototype.yb=function(){Se(this.xb),this.xb=null},s.prototype.return=function(){return this.ib!==null&&(this.ib.mb(),this.ib=null),this.yb(),{done:!0}},s.prototype.vc=function(){return this.Nb!==null?this.Nb:X(this.Cb)},typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"&&(s.prototype[Symbol.iterator]=function(){return this}),_.prototype.run=function(E,a){if(!this.db)throw"Database closed";if(a){E=this.Ob(E,a);try{E.step()}finally{E.mb()}}else{E=Ce(E);try{this.handleError(rn(this.db,E,0,0,p))}finally{Se(E)}}return this},_.prototype.exec=function(E,a,f){if(!this.db)throw"Database closed";var C=De(),A=null,y=null,U=null;try{U=y=Ce(E);var G=le(4);for(E=[];re(U,"i8")!==0;){Qe(p),Qe(G),this.handleError(wn(this.db,U,-1,p,G));var ie=re(p,"i32");if(U=re(G,"i32"),ie!==0){var M=null;for(A=new t(ie,this),a!=null&&A.bind(a);A.step();)M===null&&(M={columns:A.Lb(),values:[]},E.push(M)),M.values.push(A.get(null,f));A.mb()}}return E}catch(V){throw A&&A.mb(),V}finally{y&&Se(y),Xe(C)}},_.prototype.qc=function(E,a,f,C,A){typeof a=="function"&&(C=f,f=a,a=void 0),E=this.Ob(E,a);try{for(;E.step();)f(E.Vb(null,A))}finally{E.mb()}if(typeof C=="function")return C()},_.prototype.Ob=function(E,a){E=Ce(E);try{Qe(p),this.handleError(wn(this.db,E,-1,p,0))}finally{Se(E)}if(E=re(p,"i32"),E===0)throw"Nothing to prepare";var f=new t(E,this);return a!=null&&f.bind(a),this.Eb[E]=f},_.prototype.Ac=function(E){return new s(E,this)},_.prototype.sc=function(){if(!this.db)throw Error("Database closed");var E=this.filename+"_export";It(E,[]);var a=0,f=0;try{var C=q(E).node,A=null,y=C.Ta.write;C.Ta=Object.create(C.Ta),C.Ta.write=function(ie,M,V,ce,Ee){return A===null?y(ie,M,V,ce,Ee):(C.Ya.set(M.subarray(V,V+ce),Ee),C.Za=Math.max(C.Za,Ee+ce),ce)};var U=ae(E,p);if(a=re(p,"i32"),U!==0||(f=tn(a,"main",this.db,"main"),f===0))throw Error(me(a));if(U=Me(f,0),U===0){var G=this.exec("PRAGMA main.page_count; PRAGMA main.page_size");A=new Uint8Array(G[0].values[0][0]*G[1].values[0][0]),C.Ya=A,U=Me(f,-1)}if(U===5||U===6)throw Error("Unable to export: SQLite is busy or locked. Finish active write transactions before exporting.");if(U!==101||(U=Re(f),f=0,U!==0)||(U=Fe(a),U!==0))throw Error(me(a));return a=0,A=new Uint8Array(C.Ya.buffer,C.Ya.byteOffset,C.Za),A.length>0&&(A[18]=1,A[19]=1),A}finally{f!==0&&Re(f),a!==0&&Fe(a),On("/"+E)}},_.prototype.close=function(){this.db!==null&&(Object.values(this.Eb).forEach(function(E){E.mb()}),this.eb.forEach(O),this.eb.clear(),this.ob&&(Je(this.ob),this.ob=void 0),this.handleError(Fe(this.db)),On("/"+this.filename),this.db=null)},_.prototype.handleError=function(E){if(E===0)return null;var a=me(this.db),f=kr(this.db);throw(f&255)!==(E&255)&&(f=E),E=Error(a),E.code=H[f],E.errcode=f,E},_.prototype.wc=function(){return ne(this.db)},_.prototype.nc=function(E,a){var f=l(E,a.length);this.eb.has(f)&&(O(this.eb.get(f)),this.eb.delete(f));var C=ve(function(A,y,U){y=r(y,U);try{var G=a.apply(null,y)}catch(ie){e(A,ie);return}n(A,G)},"viii");return this.eb.set(f,[C]),this.handleError(yt(this.db,E,a.length,1,0,C,0,0,0)),this},_.prototype.mc=function(E,a){function f(M){return U.has(M)||U.set(M,C()),U.get(M)}var C=a.init||function(){return null},A=a.finalize||function(M){return M},y=a.step;if(!y)throw"An aggregate function must have a step function in "+E;var U=new Map;a=l(E,y.length-1),this.eb.has(a)&&(O(this.eb.get(a)),this.eb.delete(a));var G=ve(function(M,V,ce){var Ee=vt(M,1),Qn=f(Ee);V=r(V,ce),Qn=[Qn].concat(V);try{U.set(Ee,y.apply(null,Qn))}catch(di){U.delete(Ee),e(M,di)}},"viii"),ie=ve(function(M){var V=vt(M,1);try{var ce=A(f(V))}catch(Ee){U.delete(V),e(M,Ee);return}n(M,ce),U.delete(V)},"vi");return this.eb.set(a,[G,ie]),this.handleError(yt(this.db,E,y.length-1,1,0,0,G,ie,0)),this},_.prototype.Hc=function(E){return this.ob&&(Xt(this.db,0,0),Je(this.ob),this.ob=void 0),E?(this.ob=ve(function(a,f,C,A,y){switch(f){case 18:a="insert";break;case 23:a="update";break;case 9:a="delete";break;default:throw"unknown operationCode in updateHook callback: "+f}if(C=X(C),A=X(A),y>Number.MAX_SAFE_INTEGER)throw"rowId too big to fit inside a Number";E(a,C,A,Number(y))},"viiiij"),Xt(this.db,this.ob,0),this):this},t.prototype.bind=t.prototype.bind,t.prototype.step=t.prototype.step,t.prototype.get=t.prototype.get,t.prototype.getColumnNames=t.prototype.Lb,t.prototype.getAsObject=t.prototype.Vb,t.prototype.getSQL=t.prototype.xc,t.prototype.getNormalizedSQL=t.prototype.uc,t.prototype.run=t.prototype.run,t.prototype.reset=t.prototype.reset,t.prototype.freemem=t.prototype.Kb,t.prototype.free=t.prototype.mb,s.prototype.next=s.prototype.next,s.prototype.getRemainingSQL=s.prototype.vc,_.prototype.run=_.prototype.run,_.prototype.exec=_.prototype.exec,_.prototype.each=_.prototype.qc,_.prototype.prepare=_.prototype.Ob,_.prototype.iterateStatements=_.prototype.Ac,_.prototype.export=_.prototype.sc,_.prototype.close=_.prototype.close,_.prototype.handleError=_.prototype.handleError,_.prototype.getRowsModified=_.prototype.wc,_.prototype.create_function=_.prototype.nc,_.prototype.create_aggregate=_.prototype.mc,_.prototype.updateHook=_.prototype.Hc,o.Database=_,o.constants=Object.freeze(B)};var W="./this.program",$=(mt=(At=globalThis.document)==null?void 0:At.currentScript)==null?void 0:mt.src;h&&($=self.location.href);var on="",Bn,an;if(b||h){try{on=new URL(".",$).href}catch{}h&&(an=e=>{var n=new XMLHttpRequest;return n.open("GET",e,!1),n.responseType="arraybuffer",n.send(null),new Uint8Array(n.response)}),Bn=async e=>{if(e=await fetch(e,{credentials:"same-origin"}),e.ok)return e.arrayBuffer();throw Error(e.status+" : "+e.url)}}var cn=console.log.bind(console),se=console.error.bind(console),ge,Be=!1,dn;function xn(){var n;if(!((n=D==null?void 0:D.buffer)!=null&&n.resizable)){var e=nn.buffer;D=new Int8Array(e),Ue=new Int16Array(e),x=new Uint8Array(e),F=new Int32Array(e),w=new Uint32Array(e),gn=new Float32Array(e),bn=new Float64Array(e),Z=new BigInt64Array(e)}}function Nr(){var e=o.preRun;for(e&&(typeof e=="function"&&(e=[e]),Wn.push(...e)),e=Wn;e.length>0;)e.shift()(o)}function ur(){var e=o.postRun;for(e&&(typeof e=="function"&&(e=[e]),Yn.push(...e)),e=Yn;e.length>0;)e.shift()(o)}function be(e){var n;throw(n=o.onAbort)==null||n.call(o,e),e=`Aborted(${e})`,se(e),Be=!0,new WebAssembly.RuntimeError(e+". Build with -sASSERTIONS for more info.")}var Ln;async function Ir(e){if(!ge)try{return await Bn(e)}catch{}if(e==Ln&&ge)e=new Uint8Array(ge);else if(an)e=an(e);else throw"both async and sync fetching of the wasm failed";return e}async function Sr(e,n){try{var r=await Ir(e);return await WebAssembly.instantiate(r,n)}catch(t){se(`failed to asynchronously prepare wasm: ${t}`),be(t)}}async function lr(e){var n=Ln;if(!ge)try{var r=fetch(n,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(r,e)}catch(t){se(`wasm streaming compile failed: ${t}`),se("falling back to ArrayBuffer instantiation")}return Sr(n,e)}class Gn{constructor(n){de(this,"name","ExitStatus");this.message=`Program terminated with exit(${n})`,this.status=n}}var D,Yn=[],Wn=[],xe=!0,x,kn=new TextDecoder,qn=(e,n,r,t)=>{if(r=n+r,t)return r;for(;e[n]&&!(n>=r);)++n;return n},X=(e,n,r)=>e?kn.decode(x.subarray(e,qn(x,e,n,r))):"",Vn=(e,n)=>{for(var r=0,t=e.length-1;t>=0;t--){var s=e[t];s==="."?e.splice(t,1):s===".."?(e.splice(t,1),r++):r&&(e.splice(t,1),r--)}if(n)for(;r;r--)e.unshift("..");return e},Nn=e=>{var n=e.charAt(0)==="/",r=e.slice(-1)==="/";return(e=Vn(e.split("/").filter(t=>!!t),!n).join("/"))||n||(e="."),e&&r&&(e+="/"),(n?"/":"")+e},$n=e=>{var n=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(e).slice(1);return e=n[0],n=n[1],!e&&!n?".":(n&&(n=n.slice(0,-1)),e+n)},Ge=e=>e&&e.match(/([^\/]+|\/)\/*$/)[1],Rr=(...e)=>{for(var n="",r=!1,t=e.length-1;t>=-1&&!r;t--){if(r=t>=0?e[t]:"/",typeof r!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!r)return"";n=r+"/"+n,r=r.charAt(0)==="/"}return n=Vn(n.split("/").filter(s=>!!s),!r).join("/"),(r?"/":"")+n||"."},te=e=>{for(var n=0,r=0;r<e.length;++r){var t=e.codePointAt(r);t<=127?n++:t<=2047?n+=2:t<=65535?n+=3:(n+=4,r++)}return n},J=(e,n,r,t)=>{if(!(t>0))return 0;var s=r;t=r+t-1;for(var _=0;_<e.length;++_){var l=e.codePointAt(_);if(l<=127){if(r>=t)break;n[r++]=l}else if(l<=2047){if(r+1>=t)break;n[r++]=192|l>>6,n[r++]=128|l&63}else if(l<=65535){if(r+2>=t)break;n[r++]=224|l>>12,n[r++]=128|l>>6&63,n[r++]=128|l&63}else{if(r+3>=t)break;n[r++]=240|l>>18,n[r++]=128|l>>12&63,n[r++]=128|l>>6&63,n[r++]=128|l&63,_++}}return n[r]=0,r-s},jn=e=>{var n=Array(te(e)+1);return e=J(e,n,0,n.length),n.length=e,n},Zn=(e,n)=>{var r=0;return e&&(r|=365),n&&(r|=146),r},m={gb:null,kb(){return m.createNode(null,"/",16895,0)},createNode(e,n,r,t){if((r&61440)===24576||(r&61440)===4096)throw new S(63);return m.gb||(m.gb={dir:{node:{cb:m.Ua.cb,hb:m.Ua.hb,ub:m.Ua.ub,zb:m.Ua.zb,ac:m.Ua.ac,Gb:m.Ua.Gb,Db:m.Ua.Db,Qb:m.Ua.Qb,Fb:m.Ua.Fb},stream:{fb:m.Ta.fb}},file:{node:{cb:m.Ua.cb,hb:m.Ua.hb},stream:{fb:m.Ta.fb,read:m.Ta.read,write:m.Ta.write,Ab:m.Ta.Ab,Bb:m.Ta.Bb}},link:{node:{cb:m.Ua.cb,hb:m.Ua.hb,nb:m.Ua.nb},stream:{}},Tb:{node:{cb:m.Ua.cb,hb:m.Ua.hb},stream:br}}),r=st(e,n,r,t),k(r.mode)?(r.Ua=m.gb.dir.node,r.Ta=m.gb.dir.stream,r.Ya={}):(r.mode&61440)===32768?(r.Ua=m.gb.file.node,r.Ta=m.gb.file.stream,r.Za=0,r.Ya=m.rc??(m.rc=new Uint8Array(0))):(r.mode&61440)===40960?(r.Ua=m.gb.link.node,r.Ta=m.gb.link.stream):(r.mode&61440)===8192&&(r.Ua=m.gb.Tb.node,r.Ta=m.gb.Tb.stream),r.jb=r.ab=r.$a=Date.now(),e&&(e.Ya[n]=r,e.jb=e.ab=e.$a=r.jb),r},Ua:{cb(e){var n={};return n.oc=(e.mode&61440)===8192?e.id:1,n.zc=e.id,n.mode=e.mode,n.Cc=1,n.uid=0,n.yc=0,n.wb=e.wb,k(e.mode)?n.size=4096:(e.mode&61440)===32768?n.size=e.Za:(e.mode&61440)===40960?n.size=e.link.length:n.size=0,n.jb=new Date(e.jb),n.ab=new Date(e.ab),n.$a=new Date(e.$a),n.kc=4096,n.lc=Math.ceil(n.size/n.kc),n},hb(e,n){for(var r of["mode","atime","mtime","ctime"])n[r]!=null&&(e[r]=n[r]);n.size!==void 0&&(n=n.size,e.Za!=n&&(r=e.Ya,e.Ya=new Uint8Array(n),e.Ya.set(r.subarray(0,Math.min(n,e.Za))),e.Za=n))},ub(){throw m.Ib||(m.Ib=new S(44),m.Ib.stack="<generic error, no stack>"),m.Ib},zb(e,n,r,t){return m.createNode(e,n,r,t)},ac(e,n,r){try{var t=Ne(n,r)}catch{}if(t&&k(e.mode))for(var s in t.Ya)throw new S(55);delete e.parent.Ya[e.name],n.Ya[r]=e,e.name=r,n.$a=n.ab=e.parent.$a=e.parent.ab=Date.now()},Gb(e,n){delete e.Ya[n],e.$a=e.ab=Date.now()},Db(e,n){var r=Ne(e,n),t;for(t in r.Ya)throw new S(55);delete e.Ya[n],e.$a=e.ab=Date.now()},Qb(e){return[".","..",...Object.keys(e.Ya)]},Fb(e,n,r){return e=m.createNode(e,n,41471,0),e.link=r,e},nb(e){if((e.mode&61440)!==40960)throw new S(28);return e.link}},Ta:{read(e,n,r,t,s){return s>=e.node.Za?0:(t=Math.min(e.node.Za-s,t),n.set(e.node.Ya.subarray(s,s+t),r),t)},write(e,n,r,t,s,_){if(n.buffer===D.buffer&&(_=!1),!t)return 0;if(e=e.node,e.ab=e.$a=Date.now(),_)e.Ya=n.subarray(r,r+t),e.Za=t;else if(e.Za||s){_=s+t;var l=e.Ya.length;l>=_||(_=Math.max(_,l*(l<1048576?2:1.125)>>>0),l&&(_=Math.max(_,256)),l=e.Ya.subarray(0,e.Za),e.Ya=new Uint8Array(_),e.Ya.set(l)),e.Ya.set(n.subarray(r,r+t),s),e.Za=Math.max(e.Za,s+t)}else e.Ya=n.slice(r,r+t),e.Za=t;return t},fb(e,n,r){if(r===1?n+=e.position:r===2&&(e.node.mode&61440)===32768&&(n+=e.node.Za),n<0)throw new S(28);return n},Ab(e,n,r,t,s){if((e.node.mode&61440)!==32768)throw new S(43);if(e=e.node.Ya,s&2||e.buffer!==D.buffer){s=!0,t=Math.ceil(n/65536)*65536;var _=Ot(65536,t);if(_&&x.fill(0,_,_+t),t=_,!t)throw new S(48);e&&((r>0||r+n<e.length)&&(e=e.subarray?e.subarray(r,r+n):e.slice(r,r+n)),D.set(e,t))}else s=!1,t=e.byteOffset;return{Fc:t,bc:s}},Bb(e,n,r,t){return m.Ta.write(e,n,0,t,r,!1),0}}},un=[],Ye=e=>{var n=qn(e,0);return kn.decode(e.buffer?e.subarray(0,n):new Uint8Array(e.slice(0,n)))},zn=[];function Jn(e,n){zn[e]={input:[],output:[],sb:n},fn(e,fr)}var fr={open(e){var n=zn[e.node.wb];if(!n)throw new S(43);e.bb=n,e.seekable=!1},close(e){e.bb.sb.tb(e.bb)},tb(e){e.bb.sb.tb(e.bb)},read(e,n,r,t){if(!e.bb||!e.bb.sb.Yb)throw new S(60);for(var s=0,_=0;_<t;_++){try{var l=e.bb.sb.Yb(e.bb)}catch{throw new S(29)}if(l===void 0&&!s)throw new S(6);if(l==null||(s++,n[r+_]=l,l===10))break}return s&&(e.node.jb=Date.now()),s},write(e,n,r,t){if(!e.bb||!e.bb.sb.Pb)throw new S(60);try{for(var s=0;s<t;s++)e.bb.sb.Pb(e.bb,n[r+s])}catch{throw new S(29)}return t&&(e.node.ab=e.node.$a=Date.now()),s}},pr={Yb(){var n;e:{if(!un.length){var e=null;if((n=globalThis.window)!=null&&n.prompt&&(e=window.prompt("Input: "),e!==null&&(e+=`
`)),!e){e=null;break e}un=jn(e)}e=un.shift()}return e},Pb(e,n){n===null||n===10?(cn(Ye(e.output)),e.output=[]):n!=0&&e.output.push(n)},tb(e){var n;((n=e.output)==null?void 0:n.length)>0&&(cn(Ye(e.output)),e.output=[])},Oc(){return{Kc:25856,Mc:5,Jc:191,Lc:35387,Ic:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},Pc(){return 0},Qc(){return[24,80]}},Or={Pb(e,n){n===null||n===10?(se(Ye(e.output)),e.output=[]):n!=0&&e.output.push(n)},tb(e){var n;((n=e.output)==null?void 0:n.length)>0&&(se(Ye(e.output)),e.output=[])}},Cr=()=>e=>(crypto.getRandomValues(e),0),et=e=>(et=Cr())(e),In=null,nt={},pe=[],Ar=1,Te=[],tt=!1,rt=!0,it={},S=class{constructor(e){de(this,"name","ErrnoError");this.Wa=e}},mr=class{constructor(){de(this,"shared",{});de(this,"node",null)}get flags(){return this.shared.flags}set flags(e){this.shared.flags=e}get position(){return this.shared.position}set position(e){this.shared.position=e}},hr=class{constructor(e,n,r,t){de(this,"Ua",{});de(this,"Ta",{});de(this,"qb",null);e||(e=this),this.parent=e,this.kb=e.kb,this.id=Ar++,this.name=n,this.mode=r,this.wb=t,this.jb=this.ab=this.$a=Date.now()}get read(){return(this.mode&365)===365}set read(e){e?this.mode|=365:this.mode&=-366}get write(){return(this.mode&146)===146}set write(e){e?this.mode|=146:this.mode&=-147}Ec(){}};function q(e,n={}){if(!e)throw new S(44);n.Jb??(n.Jb=!0),e.charAt(0)==="/"||(e="//"+e);var r=0;e:for(;r<40;r++){e=e.split("/").filter(O=>!!O);for(var t=In,s="/",_=0;_<e.length;_++){var l=_===e.length-1;if(l&&n.parent)break;if(e[_]!==".")if(e[_]==="..")if(s=$n(s),t===t.parent){e=s+"/"+e.slice(_+1).join("/"),r--;continue e}else t=t.parent;else{s=Nn(s+"/"+e[_]);try{t=Ne(t,e[_])}catch(O){if((O==null?void 0:O.Wa)===44&&l&&n.Dc)return{path:s};throw O}if(!t.qb||l&&!n.Jb||(t=t.qb.root),(t.mode&61440)===40960&&(!l||n.pb)){if(!t.Ua.nb)throw new S(52);t=t.Ua.nb(t),t.charAt(0)==="/"||(t=$n(s)+"/"+t),e=t+"/"+e.slice(_+1).join("/");continue e}}}return{path:s,node:t}}throw new S(32)}function Sn(e){for(var n;;){if(e===e.parent)return e=e.kb.$b,n?e[e.length-1]!=="/"?`${e}/${n}`:e+n:e;n=n?`${e.name}/${n}`:e.name,e=e.parent}}function ln(e,n){for(var r=0,t=0;t<n.length;t++)r=(r<<5)-r+n.charCodeAt(t)|0;return(e+r>>>0)%Te.length}function Et(e){var n=ln(e.parent.id,e.name);if(Te[n]===e)Te[n]=e.rb;else for(n=Te[n];n;){if(n.rb===e){n.rb=e.rb;break}n=n.rb}}function Ne(e,n){var r=k(e.mode)?(r=Oe(e,"x"))?r:e.Ua.ub?0:2:54;if(r)throw new S(r);for(r=Te[ln(e.id,n)];r;r=r.rb){var t=r.name;if(r.parent.id===e.id&&t===n)return r}return e.Ua.ub(e,n)}function st(e,n,r,t){return e=new hr(e,n,r,t),n=ln(e.parent.id,e.name),e.rb=Te[n],Te[n]=e}function k(e){return(e&61440)===16384}function Oe(e,n){return rt?0:n.includes("r")&&!(e.mode&292)||n.includes("w")&&!(e.mode&146)||n.includes("x")&&!(e.mode&73)?2:0}function Tt(e,n){if(!k(e.mode))return 54;try{return Ne(e,n),20}catch{}return Oe(e,"wx")}function _t(e,n,r){try{var t=Ne(e,n)}catch(s){return s.Wa}if(e=Oe(e,"wx"))return e;if(r){if(!k(t.mode))return 54;if(t===t.parent||Sn(t)==="/")return 10}else if(k(t.mode))return 31;return 0}function Rn(e){if(!e)throw new S(63);return e}function Y(e){if(e=pe[e],!e)throw new S(8);return e}function ot(e,n=-1){if(e=Object.assign(new mr,e),n==-1)e:{for(n=0;n<=4096;n++)if(!pe[n])break e;throw new S(33)}return e.lb=n,pe[n]=e}function gr(e,n=-1){var r,t;return e=ot(e,n),(t=(r=e.Ta)==null?void 0:r.Nc)==null||t.call(r,e),e}function We(e,n,r){var t=e==null?void 0:e.Ta.hb;e=t?e:n,t??(t=n.Ua.hb),Rn(t);try{t(e,r)}catch(s){throw s instanceof RangeError?new S(22):s}}var br={open(e){var n,r;e.Ta=nt[e.node.wb].Ta,(r=(n=e.Ta).open)==null||r.call(n,e)},fb(){throw new S(70)}};function fn(e,n){nt[e]={Ta:n}}function at(e,n){var r=n==="/";if(r&&In)throw new S(10);if(!r&&n){var t=q(n,{Jb:!1});if(n=t.path,t=t.node,t.qb)throw new S(10);if(!k(t.mode))throw new S(54)}n={type:e,Rc:{},$b:n,Bc:[]},e=e.kb(n),e.kb=n,n.root=e,r?In=e:t&&(t.qb=n,t.kb&&t.kb.Bc.push(n))}function ke(e,n,r){var t=q(e,{parent:!0}).node;if(e=Ge(e),!e)throw new S(28);if(e==="."||e==="..")throw new S(20);var s=Tt(t,e);if(s)throw new S(s);if(!t.Ua.zb)throw new S(63);return t.Ua.zb(t,e,n,r)}function yr(e,n=438){return ke(e,n&4095|32768,0)}function ee(e,n=511){return ke(e,n&1023|16384,0)}function qe(e,n,r){typeof r>"u"&&(r=n,n=438),ke(e,n|8192,r)}function pn(e,n){if(!Rr(e))throw new S(44);var r=q(n,{parent:!0}).node;if(!r)throw new S(44);n=Ge(n);var t=Tt(r,n);if(t)throw new S(t);if(!r.Ua.Fb)throw new S(63);r.Ua.Fb(r,n,e)}function ct(e){var n=q(e,{parent:!0}).node;e=Ge(e);var r=Ne(n,e),t=_t(n,e,!0);if(t)throw new S(t);if(!n.Ua.Db)throw new S(63);if(r.qb)throw new S(10);n.Ua.Db(n,e),Et(r)}function On(e){var n=q(e,{parent:!0}).node;if(!n)throw new S(44);e=Ge(e);var r=Ne(n,e),t=_t(n,e,!1);if(t)throw new S(t);if(!n.Ua.Gb)throw new S(63);if(r.qb)throw new S(10);n.Ua.Gb(n,e),Et(r)}function Ve(e,n=!1){return e=q(e,{pb:!n}).node,Rn(e.Ua.cb)(e)}function dt(e,n,r){We(e,n,{mode:r&4095|n.mode&-4096,$a:Date.now(),Ub:!1})}function $e(e,n){e=typeof e=="string"?q(e,{pb:!0}).node:e,dt(null,e,n)}function Lt(e,n,r){if(k(n.mode))throw new S(31);if((n.mode&61440)!==32768)throw new S(28);var t=Oe(n,"w");if(t)throw new S(t);We(e,n,{size:r,timestamp:Date.now()})}function Ur(e,n,r,t=!1){e=q(e,{pb:!t}),We(null,e.node,{jb:n,ab:r,Ub:t})}function ye(e,n,r=438){if(e==="")throw new S(44);if(typeof n=="string"){var t={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090}[n];if(typeof t>"u")throw Error(`Unknown file open mode: ${n}`);n=t}if(r=n&64?r&4095|32768:0,typeof e=="object")t=e;else{var s=e.endsWith("/");e=q(e,{pb:!(n&131072),Dc:!0}),t=e.node,e=e.path}var _=!1;if(n&64)if(t){if(n&128)throw new S(20)}else{if(s)throw new S(31);t=ke(e,r|511,0),_=!0}if(!t)throw new S(44);if((t.mode&61440)===8192&&(n&=-513),n&65536&&!k(t.mode))throw new S(54);if(!_&&(t?(t.mode&61440)===40960?s=32:(s=["r","w","rw"][n&3],n&512&&(s+="w"),s=k(t.mode)&&(s!=="r"||n&576)?31:Oe(t,s)):s=44,s))throw new S(s);return n&512&&!_&&(s=t,s=typeof s=="string"?q(s,{pb:!0}).node:s,Lt(null,s,0)),n&=-131713,s=ot({node:t,path:Sn(t),flags:n,seekable:!0,position:0,Ta:t.Ta,Gc:[],error:!1}),s.Ta.open&&s.Ta.open(s),_&&$e(t,r&511),!o.logReadFiles||n&1||e in it||(it[e]=1,se(`read file: ${e}`)),s}function Nt(e){var n;if(e.lb===null)throw new S(8);e.Mb&&(e.Mb=null),(n=e.node)==null||n.Ec();try{e.Ta.close&&e.Ta.close(e)}catch(r){throw r}finally{pe[e.lb]=null}e.lb=null}function ut(e,n,r){if(e.lb===null)throw new S(8);if(!e.seekable||!e.Ta.fb)throw new S(70);if(r!=0&&r!=1&&r!=2)throw new S(28);e.position=e.Ta.fb(e,n,r),e.Gc=[]}function Cn(e,n,r,t,s){if(t<0||s<0)throw new S(28);if(e.lb===null)throw new S(8);if(!(e.flags&2097155))throw new S(8);if(k(e.node.mode))throw new S(31);if(!e.Ta.write)throw new S(28);e.seekable&&e.flags&1024&&ut(e,0,2);var _=typeof s<"u";if(!_)s=e.position;else if(!e.seekable)throw new S(70);return n=e.Ta.write(e,n,r,t,s,void 0),_||(e.position+=n),n}function wr(){var e,n,r;tt=!0,e??(e=o.stdin),n??(n=o.stdout),r??(r=o.stderr),e?_e("stdin",e):pn("/dev/tty","/dev/stdin"),n?_e("stdout",null,n):pn("/dev/tty","/dev/stdout"),r?_e("stderr",null,r):pn("/dev/tty1","/dev/stderr"),ye("/dev/stdin",0),ye("/dev/stdout",1),ye("/dev/stderr",1)}function It(e,n){var r="/",t=e;r&&(r=typeof r=="string"?r:Sn(r),t=e?Nn(r+"/"+e):r),e=Zn(!0,!0),t=yr(t,e),n&&(typeof n=="string"&&(n=jn(n)),n.subarray||(n=new Uint8Array(n)),$e(t,e|146),r=ye(t,577),Cn(r,n,0,n.length,0),Nt(r),$e(t,e))}function _e(e,n,r){e=Nn("/dev/"+e);var t=Zn(!!n,!!r);_e.Zb??(_e.Zb=64);var s=_e.Zb++<<8|0;fn(s,{open(_){_.seekable=!1},close(){var _;(_=r==null?void 0:r.buffer)!=null&&_.length&&r(10)},read(_,l,O,Q){for(var p=0,R=0;R<Q;R++){try{var H=n()}catch{throw new S(29)}if(H===void 0&&!p)throw new S(6);if(H==null)break;p++,l[O+R]=H}return p&&(_.node.jb=Date.now()),p},write(_,l,O,Q){for(var p=0;p<Q;p++)try{r(l[O+p])}catch{throw new S(29)}return Q&&(_.node.ab=_.node.$a=Date.now()),p}}),qe(e,t,s)}var v={},F,Z,w;function ue(e,n,r=!1){if(n.charAt(0)==="/")return n;if(e=e===-100?"/":Y(e).path,n.length==0){if(!r)throw new S(44);return e}return e+"/"+n}function je(e,n){w[e>>2]=n.oc,w[e+4>>2]=n.mode,w[e+8>>2]=n.Cc,w[e+12>>2]=n.uid,w[e+16>>2]=n.yc,w[e+20>>2]=n.wb,Z[e+24>>3]=BigInt(n.size),F[e+32>>2]=4096,F[e+36>>2]=n.lc;var r=n.jb.getTime(),t=n.ab.getTime(),s=n.$a.getTime();return Z[e+40>>3]=BigInt(Math.floor(r/1e3)),w[e+48>>2]=r%1e3*1e3*1e3,Z[e+56>>3]=BigInt(Math.floor(t/1e3)),w[e+64>>2]=t%1e3*1e3*1e3,Z[e+72>>3]=BigInt(Math.floor(s/1e3)),w[e+80>>2]=s%1e3*1e3*1e3,Z[e+88>>3]=BigInt(n.zc),0}var Ze=void 0,Ue,ze=()=>{var e=F[+Ze>>2];return Ze+=4,e},An=0,Qr=[0,31,60,91,121,152,182,213,244,274,305,335],vr=[0,31,59,90,120,151,181,212,243,273,304,334],St=e=>{if(!(e instanceof Gn||e=="unwind"))throw e},lt=e=>{var n;throw dn=e,xe||An>0||((n=o.onExit)==null||n.call(o,e),Be=!0),new Gn(e)},we={},mn={},Rt=()=>{var t;if(!hn){var e={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(((t=globalThis.navigator)==null?void 0:t.language)??"C").replace("-","_")+".UTF-8",_:W},n;for(n in mn)mn[n]===void 0?delete e[n]:e[n]=mn[n];var r=[];for(n in e)r.push(`${n}=${e[n]}`);hn=r}return hn},hn,gn,bn;function Qe(e){var n="i32";switch(n.endsWith("*")&&(n="*"),n){case"i1":D[e]=0;break;case"i8":D[e]=0;break;case"i16":Ue[e>>1]=0;break;case"i32":F[e>>2]=0;break;case"i64":Z[e>>3]=BigInt(0);break;case"float":gn[e>>2]=0;break;case"double":bn[e>>3]=0;break;case"*":w[e>>2]=0;break;default:be(`invalid type for setValue: ${n}`)}}function re(e,n="i8"){switch(n.endsWith("*")&&(n="*"),n){case"i1":return D[e];case"i8":return D[e];case"i16":return Ue[e>>1];case"i32":return F[e>>2];case"i64":return Z[e>>3];case"float":return gn[e>>2];case"double":return bn[e>>3];case"*":return w[e>>2];default:be(`invalid type for getValue: ${n}`)}}var Xr=(e,n,r,t)=>{var s={string:p=>{var R=0;if(p!=null&&p!==0){R=te(p)+1;var H=le(R);J(p,x,H,R),R=H}return R},array:p=>{var R=le(p.length);return D.set(p,R),R}};e=o["_"+e];var _=[],l=0;if(t)for(var O=0;O<t.length;O++){var Q=s[r[O]];Q?(l||(l=De()),_[O]=Q(t[O])):_[O]=t[O]}return r=e(..._),r=function(p){return l&&Xe(l),n==="string"?X(p):n==="boolean"?!!p:p}(r)},Ce=e=>{var n=te(e)+1,r=en(n);return r&&J(e,x,r,n),r},yn=[],Ie,Je=e=>{Ie.delete(oe.get(e)),oe.set(e,null),yn.push(e)},ft=e=>{var n=e.length;return[n%128|128,n>>7,...e]},Dr={i:127,p:127,j:126,f:125,d:124,e:111},pt=e=>ft(Array.from(e,n=>Dr[n])),ve=(e,n)=>{if(!Ie){Ie=new WeakMap;var r=oe.length;if(Ie)for(var t=0;t<0+r;t++){var s=oe.get(t);s&&Ie.set(s,t)}}if(r=Ie.get(e)||0)return r;r=yn.length?yn.pop():oe.grow(1);try{oe.set(r,e)}catch(_){if(!(_ instanceof TypeError))throw _;n=Uint8Array.of(0,97,115,109,1,0,0,0,1,...ft([1,96,...pt(n.slice(1)),...pt(n[0]==="v"?"":n[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),n=new WebAssembly.Module(n),n=new WebAssembly.Instance(n,{e:{f:e}}).exports.f,oe.set(r,n)}return Ie.set(e,r),r};Te.length=4096,at(m,"/"),ee("/tmp"),ee("/home"),ee("/home/web_user"),function(){ee("/dev"),fn(259,{read:()=>0,write:(t,s,_,l)=>l,fb:()=>0}),qe("/dev/null",259),Jn(1280,pr),Jn(1536,Or),qe("/dev/tty",1280),qe("/dev/tty1",1536);var e=new Uint8Array(1024),n=0,r=()=>(n||(et(e),n=e.byteLength),e[--n]);_e("random",r),_e("urandom",r),ee("/dev/shm"),ee("/dev/shm/tmp")}(),function(){ee("/proc");var e=ee("/proc/self");ee("/proc/self/fd"),at({kb(){var n=st(e,"fd",16895,73);return n.Ta={fb:m.Ta.fb},n.Ua={ub(r,t){r=+t;var s=Y(r);return r={parent:null,kb:{$b:"fake"},Ua:{nb:()=>s.path},id:r+1},r.parent=r},Qb(){return Array.from(pe.entries()).filter(([,r])=>r).map(([r])=>r.toString())}},n}},"/proc/self/fd")}(),o.noExitRuntime&&(xe=o.noExitRuntime),o.print&&(cn=o.print),o.printErr&&(se=o.printErr),o.wasmBinary&&(ge=o.wasmBinary),o.thisProgram&&(W=o.thisProgram);var Ae=o.preInit;if(Ae)for(typeof Ae=="function"&&(o.preInit=Ae=[Ae]);Ae.length>0;)Ae.shift()();o.stackSave=()=>De(),o.stackRestore=e=>Xe(e),o.stackAlloc=e=>le(e),o.cwrap=(e,n,r,t)=>{var s=!r||r.every(_=>_==="number"||_==="boolean");return n!=="string"&&s&&!t?o["_"+e]:(..._)=>Xr(e,n,r,_)},o.addFunction=ve,o.removeFunction=Je,o.UTF8ToString=X,o.lengthBytesUTF8=te,o.stringToNewUTF8=Ce,o.writeArrayToMemory=(e,n)=>{D.set(e,n)};var en,Se,Ot,Ct,Xe,le,De,nn,oe,Fr={a:(e,n,r,t)=>be(`Assertion failed: ${X(e)}, at: `+[n?X(n):"unknown filename",r,t?X(t):"unknown function"]),i:function(e,n){try{return e=X(e),$e(e,n),0}catch(r){if(typeof v>"u"||r.name!=="ErrnoError")throw r;return-r.Wa}},D:function(e,n,r){try{if(n=X(n),n=ue(e,n),r&-8)return-28;var t=q(n,{pb:!0}).node;return t?(e="",r&4&&(e+="r"),r&2&&(e+="w"),r&1&&(e+="x"),e&&Oe(t,e)?-2:0):-44}catch(s){if(typeof v>"u"||s.name!=="ErrnoError")throw s;return-s.Wa}},j:function(e,n){try{var r=Y(e);return dt(r,r.node,n),0}catch(t){if(typeof v>"u"||t.name!=="ErrnoError")throw t;return-t.Wa}},h:function(e){try{var n=Y(e);return We(n,n.node,{timestamp:Date.now(),Ub:!1}),0}catch(r){if(typeof v>"u"||r.name!=="ErrnoError")throw r;return-r.Wa}},b:function(e,n,r){Ze=r;try{var t=Y(e);switch(n){case 0:var s=ze();if(s<0)break;for(;pe[s];)s++;return gr(t,s).lb;case 1:case 2:return 0;case 3:return t.flags;case 4:return s=ze(),t.flags=t.flags&-289793|s&289792,0;case 12:return s=ze(),Ue[s+0>>1]=2,0;case 13:case 14:return 0}return-28}catch(_){if(typeof v>"u"||_.name!=="ErrnoError")throw _;return-_.Wa}},g:function(e,n){try{var r=Y(e),t=r.node,s=r.Ta.cb;e=s?r:t,s??(s=t.Ua.cb),Rn(s);var _=s(e);return je(n,_)}catch(l){if(typeof v>"u"||l.name!=="ErrnoError")throw l;return-l.Wa}},J:function(e,n){n=n<-9007199254740992||n>9007199254740992?NaN:Number(n);try{if(isNaN(n))return-22;var r=Y(e);if(n<0||!(r.flags&2097155))throw new S(28);return Lt(r,r.node,n),0}catch(t){if(typeof v>"u"||t.name!=="ErrnoError")throw t;return-t.Wa}},I:function(e,n){try{if(!n)return-28;var r=te("/")+1;return n<r?-68:(J("/",x,e,n),r)}catch(t){if(typeof v>"u"||t.name!=="ErrnoError")throw t;return-t.Wa}},F:()=>0,M:function(e,n){try{return e=X(e),je(n,Ve(e,!0))}catch(r){if(typeof v>"u"||r.name!=="ErrnoError")throw r;return-r.Wa}},C:function(e,n,r){try{return n=X(n),n=ue(e,n),ee(n,r&-19),0}catch(t){if(typeof v>"u"||t.name!=="ErrnoError")throw t;return-t.Wa}},L:function(e,n,r,t){try{n=X(n);var s=t&256;return n=ue(e,n,t&4096),je(r,s?Ve(n,!0):Ve(n))}catch(_){if(typeof v>"u"||_.name!=="ErrnoError")throw _;return-_.Wa}},x:function(e,n,r,t){Ze=t;try{n=X(n),n=ue(e,n);var s=t?ze():0;return r&64&&(s&=-19),ye(n,r,s).lb}catch(_){if(typeof v>"u"||_.name!=="ErrnoError")throw _;return-_.Wa}},s:function(e,n,r,t){try{if(n=X(n),n=ue(e,n),t<=0)return-28;var s=q(n).node;if(!s)throw new S(44);if(!s.Ua.nb)throw new S(28);var _=s.Ua.nb(s),l=Math.min(t,te(_)),O=D[r+l];return J(_,x,r,t+1),D[r+l]=O,l}catch(Q){if(typeof v>"u"||Q.name!=="ErrnoError")throw Q;return-Q.Wa}},r:function(e){try{return e=X(e),ct(e),0}catch(n){if(typeof v>"u"||n.name!=="ErrnoError")throw n;return-n.Wa}},N:function(e,n){try{return e=X(e),je(n,Ve(e))}catch(r){if(typeof v>"u"||r.name!=="ErrnoError")throw r;return-r.Wa}},o:function(e,n,r){try{if(n=X(n),n=ue(e,n),r)if(r===512)ct(n);else return-28;else On(n);return 0}catch(t){if(typeof v>"u"||t.name!=="ErrnoError")throw t;return-t.Wa}},n:function(e,n,r,t){try{t&=256,n=X(n),n=ue(e,n,!0);var s=Date.now();if(r){let O=function(Q){var p=F[Q+8>>2];return p==1073741823?s:p==1073741822?null:(w[Q>>2]+F[Q+4>>2]*4294967296)*1e3+Math.floor(p/1e6)};var _=O(r),l=O(r+16)}else l=_=s;return(l??_)!==null&&Ur(n,_,l,t),0}catch(O){if(typeof v>"u"||O.name!=="ErrnoError")throw O;return-O.Wa}},w:()=>be(""),v:()=>{xe=!1,An=0},A:function(e,n){if(e=e<-9007199254740992||e>9007199254740992?NaN:Number(e),e=new Date(e*1e3),isNaN(e.getTime()))return 1;F[n>>2]=e.getSeconds(),F[n+4>>2]=e.getMinutes(),F[n+8>>2]=e.getHours(),F[n+12>>2]=e.getDate(),F[n+16>>2]=e.getMonth(),F[n+20>>2]=e.getFullYear()-1900,F[n+24>>2]=e.getDay();var r=e.getFullYear();F[n+28>>2]=(r%4!==0||r%100===0&&r%400!==0?vr:Qr)[e.getMonth()]+e.getDate()-1|0,F[n+36>>2]=-(e.getTimezoneOffset()*60),r=new Date(e.getFullYear(),6,1).getTimezoneOffset();var t=new Date(e.getFullYear(),0,1).getTimezoneOffset();return F[n+32>>2]=(r!=t&&e.getTimezoneOffset()==Math.min(t,r))|0,0},y:function(e,n,r,t,s,_,l){s=s<-9007199254740992||s>9007199254740992?NaN:Number(s);try{var O=Y(t);if(n&2&&!(r&2)&&(O.flags&2097155)!==2)throw new S(2);if((O.flags&2097155)===1)throw new S(2);if(!O.Ta.Ab)throw new S(43);if(!e)throw new S(28);var Q=O.Ta.Ab(O,e,s,n,r),p=Q.Fc;return F[_>>2]=Q.bc,w[l>>2]=p,0}catch(R){if(typeof v>"u"||R.name!=="ErrnoError")throw R;return-R.Wa}},z:function(e,n,r,t,s,_){_=_<-9007199254740992||_>9007199254740992?NaN:Number(_);try{var l=Y(s);if(r&2){if((l.node.mode&61440)!==32768)throw new S(43);t&2||l.Ta.Bb&&l.Ta.Bb(l,x.subarray(e,e+n),_,n,t)}}catch(O){if(typeof v>"u"||O.name!=="ErrnoError")throw O;return-O.Wa}},k:(e,n)=>{if(we[e]&&(clearTimeout(we[e].id),delete we[e]),!n)return 0;var r=setTimeout(()=>{delete we[e];var t=[e,performance.now()],s=Ct;if(!Be)try{s(...t)}catch(_){St(_)}finally{if(!(xe||An>0))try{dn=t=dn,lt(t)}catch(_){St(_)}}},n);return we[e]={id:r,Sc:n},0},B:(e,n,r,t)=>{var s=new Date().getFullYear(),_=new Date(s,0,1).getTimezoneOffset();s=new Date(s,6,1).getTimezoneOffset(),w[e>>2]=Math.max(_,s)*60,F[n>>2]=+(_!=s),n=l=>{var O=Math.abs(l);return`UTC${l>=0?"-":"+"}${String(Math.floor(O/60)).padStart(2,"0")}${String(O%60).padStart(2,"0")}`},e=n(_),n=n(s),s<_?(J(e,x,r,17),J(n,x,t,17)):(J(e,x,t,17),J(n,x,r,17))},d:()=>Date.now(),p:()=>2147483648,c:()=>performance.now(),l:e=>{var n=x.length;if(e>>>=0,e>2147483648)return!1;for(var r=1;r<=4;r*=2){var t=n*(1+.2/r);t=Math.min(t,e+100663296);e:{t=(Math.min(2147483648,Math.ceil(Math.max(e,t)/65536)*65536)-nn.buffer.byteLength+65535)/65536|0;try{nn.grow(t),xn();var s=1;break e}catch{}s=void 0}if(s)return!0}return!1},G:(e,n)=>{var r=0,t=0,s;for(s of Rt()){var _=n+r;w[e+t>>2]=_,r+=J(s,x,_,1/0)+1,t+=4}return 0},H:(e,n)=>{var r=Rt();w[e>>2]=r.length,e=0;for(var t of r)e+=te(t)+1;return w[n>>2]=e,0},e:function(e){try{var n=Y(e);return Nt(n),0}catch(r){if(typeof v>"u"||r.name!=="ErrnoError")throw r;return r.Wa}},m:function(e,n){try{var r=Y(e);return D[n]=r.bb?2:k(r.mode)?3:(r.mode&61440)===40960?7:4,Ue[n+2>>1]=0,Z[n+8>>3]=BigInt(0),Z[n+16>>3]=BigInt(0),0}catch(t){if(typeof v>"u"||t.name!=="ErrnoError")throw t;return t.Wa}},t:function(e,n,r,t){try{e:{var s=Y(e);e=n;for(var _,l=n=0;l<r;l++){var O=w[e>>2],Q=w[e+4>>2];e+=8;try{var p=s,R=O,H=Q,ae=_,Fe=D;if(H<0||ae<0)throw new S(28);if(p.lb===null)throw new S(8);if((p.flags&2097155)===1)throw new S(8);if(k(p.node.mode))throw new S(31);if(!p.Ta.read)throw new S(28);var tn=typeof ae<"u";if(!tn)ae=p.position;else if(!p.seekable)throw new S(70);var Me=p.Ta.read(p,Fe,R,H,ae);tn||(p.position+=Me);var Re=Me}catch(ne){if(n>0&&ne instanceof S&&(ne.Wa==6||ne.Wa==6))break;throw ne}if(Re<0){var rn=-1;break e}if(n+=Re,Re<Q)break;typeof _<"u"&&(_+=Re)}rn=n}return w[t>>2]=rn,0}catch(ne){if(typeof v>"u"||ne.name!=="ErrnoError")throw ne;return ne.Wa}},E:function(e,n,r,t){n=n<-9007199254740992||n>9007199254740992?NaN:Number(n);try{if(isNaN(n))return 22;var s=Y(e);return ut(s,n,r),Z[t>>3]=BigInt(s.position),s.Mb&&!n&&r===0&&(s.Mb=null),0}catch(_){if(typeof v>"u"||_.name!=="ErrnoError")throw _;return _.Wa}},K:function(e){var r,t;try{var n=Y(e);return(t=(r=n.Ta)==null?void 0:r.tb)==null?void 0:t.call(r,n)}catch(s){if(typeof v>"u"||s.name!=="ErrnoError")throw s;return s.Wa}},q:function(e,n,r,t){try{var s=Y(e);if(e=n,r==1)var _=Cn(s,D,w[e>>2],w[e+4>>2]);else{for(var l=n=0,O=e;l<r;l++,O+=8)n+=w[O+4>>2];var Q=new Uint8Array(n);for(l=O=0;l<r;l++,e+=8){var p=w[e>>2],R=w[e+4>>2];Q.set(x.subarray(p,p+R),O),O+=R}_=Cn(s,Q,0,n)}return w[t>>2]=_,0}catch(H){if(typeof v>"u"||H.name!=="ErrnoError")throw H;return H.Wa}},u:lt,f:function(e){console.warn("sql.js: legacy function "+X(e)+"() is deprecated and will be disabled by default in the next major version. Initialize with useOldExtensionFunctions: false to use native SQLite functions. See https://github.com/sql-js/sql.js/pull/647")}};async function Mr(){var n;Nr();var e=o.setStatus;e&&(e("Running..."),await new Promise(r=>setTimeout(r,1)),setTimeout(e,1,"")),Be||(o.noFSInit||tt||wr(),Un.P(),rt=!1,(n=o.onRuntimeInitialized)==null||n.call(o),ur())}var Un;return async function(){function e(t){return t=Un=t.exports,o._sqlite3_memory_used=t.R,o._sqlite3_free=t.S,o._sqlite3_value_text=t.T,o._sqlite3_prepare_v2=t.U,o._sqlite3_step=t.V,o._sqlite3_reset=t.W,o._sqlite3_exec=t.X,o._sqlite3_finalize=t.Y,o._sqlite3_column_name=t.Z,o._sqlite3_column_text=t._,o._sqlite3_column_type=t.$,o._sqlite3_errmsg=t.aa,o._sqlite3_backup_init=t.ba,o._sqlite3_backup_step=t.ca,o._sqlite3_backup_finish=t.da,o._sqlite3_clear_bindings=t.ea,o._sqlite3_value_blob=t.fa,o._sqlite3_value_bytes=t.ga,o._sqlite3_value_double=t.ha,o._sqlite3_value_int=t.ia,o._sqlite3_value_type=t.ja,o._sqlite3_result_blob=t.ka,o._sqlite3_result_double=t.la,o._sqlite3_result_error=t.ma,o._sqlite3_result_int=t.na,o._sqlite3_result_int64=t.oa,o._sqlite3_result_null=t.pa,o._sqlite3_result_text=t.qa,o._sqlite3_aggregate_context=t.ra,o._sqlite3_column_count=t.sa,o._sqlite3_data_count=t.ta,o._sqlite3_column_blob=t.ua,o._sqlite3_column_bytes=t.va,o._sqlite3_column_double=t.wa,o._sqlite3_bind_blob=t.xa,o._sqlite3_bind_double=t.ya,o._sqlite3_bind_int=t.za,o._sqlite3_bind_int64=t.Aa,o._sqlite3_bind_text=t.Ba,o._sqlite3_bind_parameter_index=t.Ca,o._sqlite3_sql=t.Da,o._sqlite3_normalized_sql=t.Ea,o._sqlite3_changes=t.Fa,o._sqlite3_close_v2=t.Ga,o._sqlite3_create_function_v2=t.Ha,o._sqlite3_update_hook=t.Ia,o._sqlite3_extended_errcode=t.Ja,o._sqlite3_open=t.Ka,en=o._malloc=t.La,Se=o._free=t.Ma,o._RegisterExtensionFunctions=t.Na,Ot=t.Oa,Ct=t.Pa,Xe=t.Qa,le=t.Ra,De=t.Sa,nn=t.O,oe=t.Q,xn(),Un}var n={a:Fr},r=o.instantiateWasm;return r?new Promise(t=>{r(n,s=>t(e(s)))}):(Ln??(Ln=o.locateFile?o.locateFile("sql-wasm-browser.wasm",on):on+"sql-wasm-browser.wasm"),function(t){return e(t.instance)}(await lr(n)))}().then(()=>Mr()),I}),d)};i.exports=c,i.exports.default=c})(z);var fe=z.exports,Dt=Le(fe),Ft=""+new URL("sql-wasm-Bu87Kycj.wasm",self.location.href).href,Mt=`-- =====================================================================
-- Veterinary Medical Reference — CONTENT database (scientific data)
-- Schema version: 3  (2: emergency dose-match triggers; 3: book-extracted content, clinical cases, surgery)
--
-- This database holds the scientific content only. It is replaced as a
-- whole when a new content package is published ("Check for Updates"),
-- so it never contains user data. User data lives in user.sql.
--
-- Conventions
--   * Stable TEXT primary keys (e.g. 'sp_cat', 'drug_000123'). IDs never
--     change once published, so links, favourites and sync stay valid.
--   * Bilingual display fields use *_ar / *_en column pairs.
--   * Every scientific record carries a review lifecycle:
--       status: draft -> in_review -> published -> retired
--       is_demo = 1 marks sample data that must never be published.
--     A record can only be 'published' if it is not demo data and a
--     reviewer + review date are recorded (enforced by CHECK).
--       status 'extracted' = added automatically by the Book Center from a
--     cited book page and NOT reviewed by a person. It is shown to users,
--     always labelled as such together with its book and page, and must
--     carry its source (enforced by CHECK on doses / via entity_references).
--   * Doses are ALWAYS tied to exactly one species (NOT NULL). There is
--     no "all species" dose. Lookups never fall back to another species.
--   * 'references' is an SQL keyword, so the table is named
--     scientific_references.
-- =====================================================================

PRAGMA foreign_keys = ON;

-- ---------------------------------------------------------------------
-- Users, roles and audit (mirrored from the server for the admin app)
-- ---------------------------------------------------------------------
CREATE TABLE roles (
  id               TEXT PRIMARY KEY CHECK (id IN ('super_admin','scientific_editor','medical_reviewer','user')),
  name_ar          TEXT NOT NULL,
  name_en          TEXT NOT NULL,
  permissions_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(permissions_json))
);

CREATE TABLE users (
  id           TEXT PRIMARY KEY,
  email        TEXT NOT NULL UNIQUE COLLATE NOCASE,
  display_name TEXT NOT NULL,
  role_id      TEXT NOT NULL REFERENCES roles(id),
  is_active    INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0,1)),
  created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE audit_logs (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     TEXT REFERENCES users(id),
  action      TEXT NOT NULL CHECK (action IN ('create','update','delete','submit_review','approve','reject','publish','retire','import','export','backup','restore')),
  entity_type TEXT NOT NULL,
  entity_id   TEXT,
  before_json TEXT CHECK (before_json IS NULL OR json_valid(before_json)),
  after_json  TEXT CHECK (after_json IS NULL OR json_valid(after_json)),
  note        TEXT,
  created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE INDEX idx_audit_entity ON audit_logs(entity_type, entity_id);

-- Full snapshot history for every scientific record (Version History).
CREATE TABLE record_versions (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  entity_type   TEXT NOT NULL,
  entity_id     TEXT NOT NULL,
  version       INTEGER NOT NULL CHECK (version >= 1),
  snapshot_json TEXT NOT NULL CHECK (json_valid(snapshot_json)),
  changed_by    TEXT REFERENCES users(id),
  change_note   TEXT,
  created_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  UNIQUE (entity_type, entity_id, version)
);

-- Content package versions (separate from the app version).
CREATE TABLE database_versions (
  version        INTEGER PRIMARY KEY CHECK (version >= 1),
  schema_version INTEGER NOT NULL CHECK (schema_version >= 1),
  released_at    TEXT NOT NULL,
  is_demo        INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),
  checksum       TEXT,
  notes_ar       TEXT,
  notes_en       TEXT
);

-- ---------------------------------------------------------------------
-- Scientific references and evidence
-- ---------------------------------------------------------------------
CREATE TABLE scientific_references (
  id               TEXT PRIMARY KEY,
  ref_type         TEXT NOT NULL CHECK (ref_type IN ('book','manual','journal_article','regulatory','university','website','product_label','other')),
  title            TEXT NOT NULL,
  authors          TEXT,
  publisher        TEXT,
  publication_year INTEGER CHECK (publication_year IS NULL OR publication_year BETWEEN 1800 AND 2100),
  edition          TEXT,
  doi              TEXT,
  url              TEXT CHECK (url IS NULL OR url LIKE 'http%'),
  isbn             TEXT,
  -- A reference is only usable for published content once a human has
  -- confirmed the citation details against the actual source.
  is_verified      INTEGER NOT NULL DEFAULT 0 CHECK (is_verified IN (0,1)),
  verified_by      TEXT REFERENCES users(id),
  verified_at      TEXT,
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),
  last_reviewed_at TEXT,
  notes            TEXT,
  CHECK (is_verified = 0 OR (verified_by IS NOT NULL AND verified_at IS NOT NULL AND is_demo = 0))
);

-- Generic link: any record -> reference, with page / section detail.
CREATE TABLE entity_references (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  entity_type    TEXT NOT NULL,
  entity_id      TEXT NOT NULL,
  reference_id   TEXT NOT NULL REFERENCES scientific_references(id) ON DELETE RESTRICT,
  field          TEXT,               -- which field the citation supports (optional)
  page           TEXT,               -- only when actually known
  evidence_level TEXT CHECK (evidence_level IS NULL OR evidence_level IN ('high','moderate','low','insufficient')),
  chapter        TEXT,               -- book chapter (Book Center)
  quote          TEXT,               -- verbatim supporting text (Book Center)
  is_extracted   INTEGER NOT NULL DEFAULT 0 CHECK (is_extracted IN (0,1)),
  UNIQUE (entity_type, entity_id, reference_id, field)
);
CREATE INDEX idx_entity_refs ON entity_references(entity_type, entity_id);

-- ---------------------------------------------------------------------
-- Species, groups, breeds
-- ---------------------------------------------------------------------
CREATE TABLE species (
  id                       TEXT PRIMARY KEY,
  code                     TEXT NOT NULL UNIQUE,
  name_ar                  TEXT NOT NULL,
  name_en                  TEXT NOT NULL,
  scientific_name          TEXT,
  is_food_producing        INTEGER NOT NULL DEFAULT 0 CHECK (is_food_producing IN (0,1)),
  -- 1 = the user must pick an animal group before doses are shown (e.g. birds)
  requires_group_selection INTEGER NOT NULL DEFAULT 0 CHECK (requires_group_selection IN (0,1)),
  icon                     TEXT,
  color                    TEXT,
  sort_order               INTEGER NOT NULL DEFAULT 0,
  is_active                INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0,1))
);

CREATE TABLE animal_groups (
  id          TEXT PRIMARY KEY,
  species_id  TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,
  code        TEXT NOT NULL,
  name_ar     TEXT NOT NULL,
  name_en     TEXT NOT NULL,
  group_kind  TEXT NOT NULL DEFAULT 'type' CHECK (group_kind IN ('type','production','age','use')),
  sort_order  INTEGER NOT NULL DEFAULT 0,
  UNIQUE (species_id, code)
);
CREATE INDEX idx_groups_species ON animal_groups(species_id);

CREATE TABLE breeds (
  id         TEXT PRIMARY KEY,
  species_id TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,
  group_id   TEXT REFERENCES animal_groups(id) ON DELETE SET NULL,
  name_ar    TEXT NOT NULL,
  name_en    TEXT NOT NULL,
  notes      TEXT,
  UNIQUE (species_id, name_en)
);

-- ---------------------------------------------------------------------
-- Diseases
-- ---------------------------------------------------------------------
-- Categories are per species (each species has its own section tree,
-- e.g. 'Mastitis' only exists for cattle).
CREATE TABLE disease_categories (
  id         TEXT PRIMARY KEY,
  species_id TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,
  code       TEXT NOT NULL,
  name_ar    TEXT NOT NULL,
  name_en    TEXT NOT NULL,
  kind       TEXT NOT NULL DEFAULT 'disease' CHECK (kind IN ('disease','clinical','drugs','other')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE (species_id, code)
);
CREATE INDEX idx_dcat_species ON disease_categories(species_id, sort_order);

CREATE TABLE diseases (
  id                       TEXT PRIMARY KEY,
  scientific_name          TEXT,
  common_name_ar           TEXT NOT NULL,
  common_name_en           TEXT NOT NULL,
  organism_type            TEXT CHECK (organism_type IS NULL OR organism_type IN ('virus','bacterium','fungus','parasite','protozoa','prion','toxin','metabolic','nutritional','genetic','neoplastic','immune_mediated','idiopathic','other')),
  causative_organism       TEXT,
  definition_ar            TEXT, definition_en            TEXT,
  etiology_ar              TEXT, etiology_en              TEXT,
  transmission_ar          TEXT, transmission_en          TEXT,
  incubation_period        TEXT,
  clinical_signs_ar        TEXT, clinical_signs_en        TEXT,
  pathological_findings_ar TEXT, pathological_findings_en TEXT,
  diagnostic_methods_ar    TEXT, diagnostic_methods_en    TEXT,
  treatment_ar             TEXT, treatment_en             TEXT,
  supportive_treatment_ar  TEXT, supportive_treatment_en  TEXT,
  prevention_ar            TEXT, prevention_en            TEXT,
  control_ar               TEXT, control_en               TEXT,
  vaccination_ar           TEXT, vaccination_en           TEXT,
  prognosis_ar             TEXT, prognosis_en             TEXT,
  complications_ar         TEXT, complications_en         TEXT,
  is_zoonotic              INTEGER CHECK (is_zoonotic IS NULL OR is_zoonotic IN (0,1)),
  is_notifiable            INTEGER CHECK (is_notifiable IS NULL OR is_notifiable IN (0,1)),
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),
  version          INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  reviewed_by      TEXT REFERENCES users(id),
  last_reviewed_at TEXT,
  created_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  CHECK (status <> 'published' OR (is_demo = 0 AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL))
);
CREATE INDEX idx_diseases_status ON diseases(status);

CREATE TABLE disease_species (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  disease_id  TEXT NOT NULL REFERENCES diseases(id) ON DELETE CASCADE,
  species_id  TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,
  group_id    TEXT REFERENCES animal_groups(id) ON DELETE CASCADE,
  category_id TEXT REFERENCES disease_categories(id) ON DELETE SET NULL,
  notes_ar    TEXT,
  notes_en    TEXT
);
CREATE UNIQUE INDEX ux_disease_species ON disease_species(disease_id, species_id, COALESCE(group_id,''), COALESCE(category_id,''));
CREATE INDEX idx_ds_species ON disease_species(species_id, category_id);

-- category must belong to the same species as the link row
CREATE TRIGGER trg_disease_species_category_match
BEFORE INSERT ON disease_species
WHEN NEW.category_id IS NOT NULL
 AND (SELECT species_id FROM disease_categories WHERE id = NEW.category_id) <> NEW.species_id
BEGIN
  SELECT RAISE(ABORT, 'disease_species: category belongs to a different species');
END;

CREATE TABLE symptoms (
  id          TEXT PRIMARY KEY,
  name_ar     TEXT NOT NULL,
  name_en     TEXT NOT NULL UNIQUE,
  body_system TEXT
);

CREATE TABLE disease_symptoms (
  disease_id      TEXT NOT NULL REFERENCES diseases(id) ON DELETE CASCADE,
  symptom_id      TEXT NOT NULL REFERENCES symptoms(id) ON DELETE CASCADE,
  species_id      TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,
  frequency       TEXT CHECK (frequency IS NULL OR frequency IN ('common','occasional','rare')),
  is_pathognomonic INTEGER NOT NULL DEFAULT 0 CHECK (is_pathognomonic IN (0,1)),
  PRIMARY KEY (disease_id, symptom_id, species_id)
);
CREATE INDEX idx_dsym_symptom ON disease_symptoms(symptom_id, species_id);

CREATE TABLE differential_diagnoses (
  disease_id              TEXT NOT NULL REFERENCES diseases(id) ON DELETE CASCADE,
  differential_disease_id TEXT NOT NULL REFERENCES diseases(id) ON DELETE CASCADE,
  species_id              TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,
  distinguishing_ar       TEXT,
  distinguishing_en       TEXT,
  PRIMARY KEY (disease_id, differential_disease_id, species_id),
  CHECK (disease_id <> differential_disease_id)
);

-- ---------------------------------------------------------------------
-- Drugs
-- ---------------------------------------------------------------------
CREATE TABLE drug_categories (
  id         TEXT PRIMARY KEY,
  parent_id  TEXT REFERENCES drug_categories(id) ON DELETE SET NULL,
  code       TEXT NOT NULL UNIQUE,
  name_ar    TEXT NOT NULL,
  name_en    TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE drugs (
  id                     TEXT PRIMARY KEY,
  generic_name           TEXT NOT NULL,
  generic_name_ar        TEXT,
  active_ingredient      TEXT NOT NULL,
  pharmacological_class  TEXT,
  category_id            TEXT REFERENCES drug_categories(id) ON DELETE SET NULL,
  mechanism_ar           TEXT, mechanism_en           TEXT,
  therapeutic_uses_ar    TEXT, therapeutic_uses_en    TEXT,
  contraindications_ar   TEXT, contraindications_en   TEXT,
  side_effects_ar        TEXT, side_effects_en        TEXT,
  adverse_reactions_ar   TEXT, adverse_reactions_en   TEXT,
  toxicity_ar            TEXT, toxicity_en            TEXT,
  pregnancy_safety       TEXT CHECK (pregnancy_safety IS NULL OR pregnancy_safety IN ('safe','caution','avoid','contraindicated','unknown')),
  pregnancy_notes        TEXT,
  lactation_safety       TEXT CHECK (lactation_safety IS NULL OR lactation_safety IN ('safe','caution','avoid','contraindicated','unknown')),
  lactation_notes        TEXT,
  storage_ar             TEXT, storage_en             TEXT,
  precautions_ar         TEXT, precautions_en         TEXT,
  -- monograph sections in the order of a standard drug handbook (filled by the content admins; additive, nullable)
  prescriber_highlights_ar TEXT, prescriber_highlights_en TEXT,
  pharmacokinetics_ar    TEXT, pharmacokinetics_en    TEXT,
  overdose_ar            TEXT, overdose_en            TEXT,
  lab_considerations_ar  TEXT, lab_considerations_en  TEXT,
  monitoring_ar          TEXT, monitoring_en          TEXT,
  client_info_ar         TEXT, client_info_en         TEXT,
  chemistry_ar           TEXT, chemistry_en           TEXT,
  compatibility_ar       TEXT, compatibility_en       TEXT,
  is_high_alert          INTEGER NOT NULL DEFAULT 0 CHECK (is_high_alert IN (0,1)),
  is_controlled          INTEGER NOT NULL DEFAULT 0 CHECK (is_controlled IN (0,1)),
  is_antimicrobial       INTEGER NOT NULL DEFAULT 0 CHECK (is_antimicrobial IN (0,1)),
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),
  version          INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  reviewed_by      TEXT REFERENCES users(id),
  last_reviewed_at TEXT,
  created_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  CHECK (status <> 'published' OR (is_demo = 0 AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL))
);
CREATE INDEX idx_drugs_category ON drugs(category_id);
CREATE INDEX idx_drugs_generic ON drugs(generic_name COLLATE NOCASE);

-- Brand names / manufacturers (one drug -> many brands).
CREATE TABLE drug_brands (
  id           TEXT PRIMARY KEY,
  drug_id      TEXT NOT NULL REFERENCES drugs(id) ON DELETE CASCADE,
  brand_name   TEXT NOT NULL,
  manufacturer TEXT,
  country      TEXT,
  UNIQUE (drug_id, brand_name, manufacturer)
);
CREATE INDEX idx_brands_name ON drug_brands(brand_name COLLATE NOCASE);

-- Per-species regulatory / usage status.
CREATE TABLE drug_species (
  drug_id         TEXT NOT NULL REFERENCES drugs(id) ON DELETE CASCADE,
  species_id      TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,
  approval_status TEXT NOT NULL DEFAULT 'unknown' CHECK (approval_status IN ('approved','extra_label','prohibited','not_recommended','unknown')),
  notes_ar        TEXT,
  notes_en        TEXT,
  PRIMARY KEY (drug_id, species_id)
);
CREATE INDEX idx_drug_species_sp ON drug_species(species_id);

-- Product strength = strength_value strength_unit per per_value per_unit
-- e.g. 50 mg per 1 mL, 250 mg per 1 tablet, 10 g per 100 g powder.
CREATE TABLE drug_formulations (
  id             TEXT PRIMARY KEY,
  drug_id        TEXT NOT NULL REFERENCES drugs(id) ON DELETE CASCADE,
  brand_id       TEXT REFERENCES drug_brands(id) ON DELETE SET NULL,
  dosage_form    TEXT NOT NULL CHECK (dosage_form IN ('tablet','chewable_tablet','capsule','injection','oral_solution','oral_suspension','oral_paste','powder','water_soluble_powder','premix','bolus','topical','spot_on','pour_on','spray','ophthalmic','otic','intramammary','intrauterine','implant','other')),
  strength_value REAL NOT NULL CHECK (strength_value > 0),
  strength_unit  TEXT NOT NULL CHECK (strength_unit IN ('mg','mcg','g','IU','mL','%')),
  per_value      REAL NOT NULL DEFAULT 1 CHECK (per_value > 0),
  per_unit       TEXT NOT NULL CHECK (per_unit IN ('mL','tablet','capsule','g','kg','dose','sachet','bolus','tube','L')),
  is_scored      INTEGER CHECK (is_scored IS NULL OR is_scored IN (0,1)),
  routes         TEXT,
  notes          TEXT
);
CREATE INDEX idx_form_drug ON drug_formulations(drug_id);

-- THE species-specific dose table. species_id is mandatory.
CREATE TABLE drug_doses (
  id                   TEXT PRIMARY KEY,
  drug_id              TEXT NOT NULL REFERENCES drugs(id) ON DELETE CASCADE,
  species_id           TEXT NOT NULL REFERENCES species(id) ON DELETE RESTRICT,
  group_id             TEXT REFERENCES animal_groups(id) ON DELETE RESTRICT,
  breed_id             TEXT REFERENCES breeds(id) ON DELETE RESTRICT,
  age_group            TEXT CHECK (age_group IS NULL OR age_group IN ('neonate','juvenile','adult','geriatric','any')),
  disease_id           TEXT REFERENCES diseases(id) ON DELETE SET NULL,
  indication_ar        TEXT,
  indication_en        TEXT NOT NULL,
  dose_min             REAL NOT NULL CHECK (dose_min > 0),
  dose_max             REAL CHECK (dose_max IS NULL OR dose_max >= dose_min),
  dose_unit            TEXT NOT NULL CHECK (dose_unit IN ('mg/kg','mcg/kg','g/kg','IU/kg','mL/kg','mg/kg/day','mcg/kg/min','mg/animal','mL/animal','IU/animal','mg/L water','g/L water','mL/L water','mg/kg feed','g/tonne feed','ppm feed')),
  route                TEXT NOT NULL CHECK (route IN ('PO','IV','IM','SC','IO','IN','IT','topical','intramammary','intrauterine','ophthalmic','otic','inhalation','rectal','drinking_water','feed','transdermal','other')),
  frequency_ar         TEXT,
  frequency_en         TEXT,
  interval_hours       REAL CHECK (interval_hours IS NULL OR interval_hours > 0),
  duration_ar          TEXT,
  duration_en          TEXT,
  duration_days_min    REAL CHECK (duration_days_min IS NULL OR duration_days_min > 0),
  duration_days_max    REAL CHECK (duration_days_max IS NULL OR duration_days_max >= duration_days_min),
  max_dose_value       REAL CHECK (max_dose_value IS NULL OR max_dose_value > 0),
  max_dose_unit        TEXT,
  max_dose_basis       TEXT CHECK (max_dose_basis IS NULL OR max_dose_basis IN ('per_administration','per_day','per_course')),
  contraindications_ar TEXT, contraindications_en TEXT,
  precautions_ar       TEXT, precautions_en       TEXT,
  withdrawal_meat_days REAL CHECK (withdrawal_meat_days IS NULL OR withdrawal_meat_days >= 0),
  withdrawal_milk_hours REAL CHECK (withdrawal_milk_hours IS NULL OR withdrawal_milk_hours >= 0),
  withdrawal_eggs_days REAL CHECK (withdrawal_eggs_days IS NULL OR withdrawal_eggs_days >= 0),
  withdrawal_notes     TEXT,
  reference_id         TEXT REFERENCES scientific_references(id) ON DELETE RESTRICT,
  reference_page       TEXT,
  evidence_level       TEXT NOT NULL DEFAULT 'insufficient' CHECK (evidence_level IN ('high','moderate','low','insufficient')),
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),
  version          INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  reviewed_by      TEXT REFERENCES users(id),
  last_reviewed_at TEXT,
  created_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  -- book-extracted doses: flagged when conflicting / incomplete; the verbatim source text is kept
  needs_review         INTEGER NOT NULL DEFAULT 0 CHECK (needs_review IN (0,1)),
  review_note          TEXT,
  source_quote         TEXT,
  -- a published dose needs a reference, a reviewer and a review date
  CHECK (status <> 'published' OR (is_demo = 0 AND reference_id IS NOT NULL AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL)),
  -- an extracted dose must say which book page it came from, and quote it
  CHECK (status <> 'extracted' OR (is_demo = 0 AND reference_id IS NOT NULL AND reference_page IS NOT NULL AND source_quote IS NOT NULL)),
  CHECK (max_dose_value IS NULL OR (max_dose_unit IS NOT NULL AND max_dose_basis IS NOT NULL))
);
CREATE INDEX idx_doses_drug_species ON drug_doses(drug_id, species_id, status);
CREATE INDEX idx_doses_species ON drug_doses(species_id);

-- group / breed on a dose must belong to the dose's species
CREATE TRIGGER trg_dose_group_species
BEFORE INSERT ON drug_doses
WHEN (NEW.group_id IS NOT NULL AND (SELECT species_id FROM animal_groups WHERE id = NEW.group_id) <> NEW.species_id)
  OR (NEW.breed_id IS NOT NULL AND (SELECT species_id FROM breeds WHERE id = NEW.breed_id) <> NEW.species_id)
BEGIN
  SELECT RAISE(ABORT, 'drug_doses: group/breed belongs to a different species');
END;

-- species that require group selection (e.g. birds) must have a group on every dose
CREATE TRIGGER trg_dose_requires_group
BEFORE INSERT ON drug_doses
WHEN NEW.group_id IS NULL
 AND (SELECT requires_group_selection FROM species WHERE id = NEW.species_id) = 1
BEGIN
  SELECT RAISE(ABORT, 'drug_doses: this species requires an animal group');
END;

-- food-producing species: a published dose must state withdrawal information
CREATE TRIGGER trg_dose_withdrawal_food_animals
BEFORE UPDATE OF status ON drug_doses
WHEN NEW.status = 'published'
 AND (SELECT is_food_producing FROM species WHERE id = NEW.species_id) = 1
 AND NEW.withdrawal_meat_days IS NULL AND NEW.withdrawal_milk_hours IS NULL
 AND NEW.withdrawal_eggs_days IS NULL AND NEW.withdrawal_notes IS NULL
BEGIN
  SELECT RAISE(ABORT, 'drug_doses: withdrawal information required for food-producing species');
END;

CREATE TRIGGER trg_dose_withdrawal_food_animals_ins
BEFORE INSERT ON drug_doses
WHEN NEW.status = 'published'
 AND (SELECT is_food_producing FROM species WHERE id = NEW.species_id) = 1
 AND NEW.withdrawal_meat_days IS NULL AND NEW.withdrawal_milk_hours IS NULL
 AND NEW.withdrawal_eggs_days IS NULL AND NEW.withdrawal_notes IS NULL
BEGIN
  SELECT RAISE(ABORT, 'drug_doses: withdrawal information required for food-producing species');
END;

CREATE TABLE drug_warnings (
  id           TEXT PRIMARY KEY,
  drug_id      TEXT NOT NULL REFERENCES drugs(id) ON DELETE CASCADE,
  species_id   TEXT REFERENCES species(id) ON DELETE CASCADE,   -- NULL = applies to the drug in general
  warning_type TEXT NOT NULL CHECK (warning_type IN ('boxed','high_alert','species_toxicity','contraindication','withdrawal','regulatory','other')),
  severity     TEXT NOT NULL CHECK (severity IN ('critical','high','moderate','info')),
  text_ar      TEXT,
  text_en      TEXT NOT NULL,
  reference_id TEXT REFERENCES scientific_references(id),
  is_demo      INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1))
);
CREATE INDEX idx_warn_drug ON drug_warnings(drug_id, species_id);

-- Pairs are stored once, canonical order (drug_a_id < drug_b_id).
-- Absence of a row NEVER means "safe" — the engine reports "no data".
CREATE TABLE drug_interactions (
  id               TEXT PRIMARY KEY,
  drug_a_id        TEXT NOT NULL REFERENCES drugs(id) ON DELETE CASCADE,
  drug_b_id        TEXT NOT NULL REFERENCES drugs(id) ON DELETE CASCADE,
  interaction_type TEXT CHECK (interaction_type IS NULL OR interaction_type IN ('pharmacokinetic','pharmacodynamic','physicochemical','unknown')),
  mechanism_ar     TEXT, mechanism_en     TEXT,
  clinical_effect_ar TEXT, clinical_effect_en TEXT NOT NULL,
  severity         TEXT NOT NULL CHECK (severity IN ('major','moderate','minor','unknown')),
  species_scope    TEXT NOT NULL DEFAULT 'specific' CHECK (species_scope IN ('all','specific')),
  recommendation_ar TEXT, recommendation_en TEXT,
  alternatives_ar  TEXT, alternatives_en  TEXT,
  reference_id     TEXT REFERENCES scientific_references(id),
  evidence_level   TEXT NOT NULL DEFAULT 'insufficient' CHECK (evidence_level IN ('high','moderate','low','insufficient')),
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),
  version          INTEGER NOT NULL DEFAULT 1,
  reviewed_by      TEXT REFERENCES users(id),
  last_reviewed_at TEXT,
  CHECK (drug_a_id < drug_b_id),
  CHECK (status <> 'published' OR (is_demo = 0 AND reference_id IS NOT NULL AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL)),
  UNIQUE (drug_a_id, drug_b_id)
);
CREATE INDEX idx_inter_b ON drug_interactions(drug_b_id);

CREATE TABLE drug_interaction_species (
  interaction_id TEXT NOT NULL REFERENCES drug_interactions(id) ON DELETE CASCADE,
  species_id     TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,
  PRIMARY KEY (interaction_id, species_id)
);

-- ---------------------------------------------------------------------
-- Diagnostic tests and species-specific reference ranges
-- ---------------------------------------------------------------------
CREATE TABLE diagnostic_tests (
  id                  TEXT PRIMARY KEY,
  code                TEXT NOT NULL UNIQUE,
  category            TEXT NOT NULL CHECK (category IN ('cbc','chemistry','liver','kidney','electrolytes','blood_gas','urinalysis','fecal','culture','sensitivity','pcr','serology','imaging','cytology','histopathology','other')),
  name_ar             TEXT NOT NULL,
  name_en             TEXT NOT NULL,
  purpose_ar          TEXT, purpose_en          TEXT,
  sample_type         TEXT,
  sample_collection_ar TEXT, sample_collection_en TEXT,
  preparation_ar      TEXT, preparation_en      TEXT,
  interpretation_ar   TEXT, interpretation_en   TEXT,
  significance_ar     TEXT, significance_en     TEXT,
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),
  reviewed_by      TEXT REFERENCES users(id),
  last_reviewed_at TEXT,
  CHECK (status <> 'published' OR (is_demo = 0 AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL))
);

CREATE TABLE reference_ranges (
  id           TEXT PRIMARY KEY,
  test_id      TEXT NOT NULL REFERENCES diagnostic_tests(id) ON DELETE CASCADE,
  analyte      TEXT NOT NULL,
  species_id   TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,  -- never a cross-species range
  group_id     TEXT REFERENCES animal_groups(id),
  age_group    TEXT,
  sample_type  TEXT,
  unit         TEXT NOT NULL,
  low_value    REAL,
  high_value   REAL,
  laboratory   TEXT,
  method       TEXT,
  reference_id TEXT REFERENCES scientific_references(id),
  is_demo      INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),
  CHECK (low_value IS NOT NULL OR high_value IS NOT NULL),
  CHECK (low_value IS NULL OR high_value IS NULL OR high_value >= low_value)
);
CREATE INDEX idx_rr_test_species ON reference_ranges(test_id, species_id);

CREATE TABLE disease_tests (
  disease_id TEXT NOT NULL REFERENCES diseases(id) ON DELETE CASCADE,
  test_id    TEXT NOT NULL REFERENCES diagnostic_tests(id) ON DELETE CASCADE,
  species_id TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,
  purpose    TEXT CHECK (purpose IS NULL OR purpose IN ('screening','confirmation','monitoring','prognosis')),
  PRIMARY KEY (disease_id, test_id, species_id)
);

-- ---------------------------------------------------------------------
-- Treatment protocols
-- ---------------------------------------------------------------------
CREATE TABLE treatment_protocols (
  id                       TEXT PRIMARY KEY,
  name_ar                  TEXT NOT NULL,
  name_en                  TEXT NOT NULL,
  species_id               TEXT NOT NULL REFERENCES species(id) ON DELETE RESTRICT,
  group_id                 TEXT REFERENCES animal_groups(id),
  disease_id               TEXT REFERENCES diseases(id) ON DELETE SET NULL,
  clinical_condition_ar    TEXT, clinical_condition_en    TEXT,
  diagnostic_requirements_ar TEXT, diagnostic_requirements_en TEXT,
  supportive_therapy_ar    TEXT, supportive_therapy_en    TEXT,
  monitoring_ar            TEXT, monitoring_en            TEXT,
  contraindications_ar     TEXT, contraindications_en     TEXT,
  withdrawal_notes         TEXT,
  reference_id             TEXT REFERENCES scientific_references(id),
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),
  version          INTEGER NOT NULL DEFAULT 1,
  reviewed_by      TEXT REFERENCES users(id),
  last_reviewed_at TEXT,
  CHECK (status <> 'published' OR (is_demo = 0 AND reference_id IS NOT NULL AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL))
);
CREATE INDEX idx_proto_species ON treatment_protocols(species_id, disease_id);

CREATE TABLE protocol_drugs (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  protocol_id TEXT NOT NULL REFERENCES treatment_protocols(id) ON DELETE CASCADE,
  drug_id     TEXT NOT NULL REFERENCES drugs(id) ON DELETE RESTRICT,
  dose_id     TEXT REFERENCES drug_doses(id) ON DELETE RESTRICT,
  sequence    INTEGER NOT NULL DEFAULT 1,
  role        TEXT NOT NULL DEFAULT 'first_line' CHECK (role IN ('first_line','alternative','adjunct','supportive')),
  notes_ar    TEXT,
  notes_en    TEXT,
  UNIQUE (protocol_id, drug_id, sequence)
);

-- the dose used in a protocol must be for the protocol's species and drug
CREATE TRIGGER trg_protocol_dose_match
BEFORE INSERT ON protocol_drugs
WHEN NEW.dose_id IS NOT NULL AND (
  (SELECT species_id FROM drug_doses WHERE id = NEW.dose_id) <> (SELECT species_id FROM treatment_protocols WHERE id = NEW.protocol_id)
  OR (SELECT drug_id FROM drug_doses WHERE id = NEW.dose_id) <> NEW.drug_id)
BEGIN
  SELECT RAISE(ABORT, 'protocol_drugs: dose does not match protocol species or drug');
END;

-- ---------------------------------------------------------------------
-- Emergency drugs and emergency cases
-- ---------------------------------------------------------------------
CREATE TABLE emergency_drugs (
  id                 TEXT PRIMARY KEY,
  drug_id            TEXT NOT NULL REFERENCES drugs(id) ON DELETE CASCADE,
  species_id         TEXT NOT NULL REFERENCES species(id) ON DELETE RESTRICT,
  category           TEXT NOT NULL CHECK (category IN ('cardiovascular','respiratory','anaphylaxis','seizures','shock','cardiac_arrest','poisoning','severe_pain','hypoglycemia','emergency_obstetrics','severe_dehydration')),
  dose_id            TEXT REFERENCES drug_doses(id) ON DELETE RESTRICT,
  indication_ar      TEXT, indication_en      TEXT NOT NULL,
  monitoring_ar      TEXT, monitoring_en      TEXT,
  adverse_effects_ar TEXT, adverse_effects_en TEXT,
  antidote_drug_id   TEXT REFERENCES drugs(id),
  reference_id       TEXT REFERENCES scientific_references(id),
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),
  reviewed_by      TEXT REFERENCES users(id),
  last_reviewed_at TEXT,
  CHECK (status <> 'published' OR (is_demo = 0 AND reference_id IS NOT NULL AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL))
);
CREATE INDEX idx_emdrug_cat ON emergency_drugs(category, species_id);

-- an emergency drug's dose must be for the same species and the same drug
CREATE TRIGGER trg_emergency_drug_dose_match
BEFORE INSERT ON emergency_drugs
WHEN NEW.dose_id IS NOT NULL AND (
  (SELECT species_id FROM drug_doses WHERE id = NEW.dose_id) <> NEW.species_id
  OR (SELECT drug_id FROM drug_doses WHERE id = NEW.dose_id) <> NEW.drug_id)
BEGIN
  SELECT RAISE(ABORT, 'emergency_drugs: dose does not match species or drug');
END;

CREATE TABLE emergency_cases (
  id                   TEXT PRIMARY KEY,
  code                 TEXT NOT NULL UNIQUE,
  name_ar              TEXT NOT NULL,
  name_en              TEXT NOT NULL,
  definition_ar        TEXT, definition_en        TEXT,
  warning_signs_ar     TEXT, warning_signs_en     TEXT,
  referral_criteria_ar TEXT, referral_criteria_en TEXT,
  complications_ar     TEXT, complications_en     TEXT,
  reference_id         TEXT REFERENCES scientific_references(id),
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),
  reviewed_by      TEXT REFERENCES users(id),
  last_reviewed_at TEXT,
  CHECK (status <> 'published' OR (is_demo = 0 AND reference_id IS NOT NULL AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL))
);

CREATE TABLE emergency_case_species (
  case_id    TEXT NOT NULL REFERENCES emergency_cases(id) ON DELETE CASCADE,
  species_id TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,
  PRIMARY KEY (case_id, species_id)
);

-- Ordered steps, by life-saving priority (priority 1 = first).
CREATE TABLE emergency_case_steps (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  case_id    TEXT NOT NULL REFERENCES emergency_cases(id) ON DELETE CASCADE,
  species_id TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,
  phase      TEXT NOT NULL CHECK (phase IN ('initial_assessment','stabilization','diagnostics','differential','treatment','drug_protocol','monitoring')),
  priority   INTEGER NOT NULL CHECK (priority >= 1),
  text_ar    TEXT,
  text_en    TEXT NOT NULL,
  dose_id    TEXT REFERENCES drug_doses(id),
  UNIQUE (case_id, species_id, priority)
);

-- a step's dose must be for the step's species, and the case must cover that species
CREATE TRIGGER trg_emergency_step_match
BEFORE INSERT ON emergency_case_steps
WHEN (NEW.dose_id IS NOT NULL AND (SELECT species_id FROM drug_doses WHERE id = NEW.dose_id) <> NEW.species_id)
  OR NOT EXISTS (SELECT 1 FROM emergency_case_species WHERE case_id = NEW.case_id AND species_id = NEW.species_id)
BEGIN
  SELECT RAISE(ABORT, 'emergency_case_steps: species/dose mismatch');
END;

-- ---------------------------------------------------------------------
-- Toxicology
-- ---------------------------------------------------------------------
CREATE TABLE toxic_agents (
  id               TEXT PRIMARY KEY,
  name_ar          TEXT NOT NULL,
  name_en          TEXT NOT NULL,
  category         TEXT NOT NULL CHECK (category IN ('drug','chemical','pesticide','plant','food','heavy_metal','household','mycotoxin','rodenticide','environmental')),
  mechanism_ar     TEXT, mechanism_en     TEXT,
  clinical_signs_ar TEXT, clinical_signs_en TEXT,
  diagnosis_ar     TEXT, diagnosis_en     TEXT,
  treatment_ar     TEXT, treatment_en     TEXT,
  supportive_ar    TEXT, supportive_en    TEXT,
  prognosis_ar     TEXT, prognosis_en     TEXT,
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),
  reviewed_by      TEXT REFERENCES users(id),
  last_reviewed_at TEXT,
  CHECK (status <> 'published' OR (is_demo = 0 AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL))
);

CREATE TABLE toxic_agent_species (
  agent_id         TEXT NOT NULL REFERENCES toxic_agents(id) ON DELETE CASCADE,
  species_id       TEXT NOT NULL REFERENCES species(id) ON DELETE CASCADE,
  susceptibility   TEXT NOT NULL DEFAULT 'unknown' CHECK (susceptibility IN ('high','moderate','low','unknown')),
  toxic_dose_text  TEXT,
  toxic_dose_value REAL CHECK (toxic_dose_value IS NULL OR toxic_dose_value > 0),
  toxic_dose_unit  TEXT,
  reference_id     TEXT REFERENCES scientific_references(id),
  PRIMARY KEY (agent_id, species_id),
  -- a toxic dose may only be stored with its source
  CHECK ((toxic_dose_value IS NULL AND toxic_dose_text IS NULL) OR reference_id IS NOT NULL)
);

CREATE TABLE antidotes (
  id             TEXT PRIMARY KEY,
  toxic_agent_id TEXT NOT NULL REFERENCES toxic_agents(id) ON DELETE CASCADE,
  drug_id        TEXT REFERENCES drugs(id),
  name_ar        TEXT,
  name_en        TEXT NOT NULL,
  notes_ar       TEXT,
  notes_en       TEXT,
  reference_id   TEXT REFERENCES scientific_references(id)
);

-- ---------------------------------------------------------------------
-- Vaccination
-- ---------------------------------------------------------------------
CREATE TABLE vaccination_protocols (
  id                TEXT PRIMARY KEY,
  species_id        TEXT NOT NULL REFERENCES species(id) ON DELETE RESTRICT,
  group_id          TEXT REFERENCES animal_groups(id),
  vaccine_name      TEXT NOT NULL,
  disease_id        TEXT REFERENCES diseases(id),
  disease_text      TEXT,
  age_text_ar       TEXT, age_text_en TEXT,
  age_min_days      INTEGER CHECK (age_min_days IS NULL OR age_min_days >= 0),
  dose_text         TEXT,
  route             TEXT,
  schedule_ar       TEXT, schedule_en       TEXT,
  booster_ar        TEXT, booster_en        TEXT,
  storage_ar        TEXT, storage_en        TEXT,
  contraindications_ar TEXT, contraindications_en TEXT,
  manufacturer      TEXT,
  manufacturer_instructions TEXT,
  region_note       TEXT,              -- epidemiological region the schedule applies to
  reference_id      TEXT REFERENCES scientific_references(id),
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),
  reviewed_by      TEXT REFERENCES users(id),
  last_reviewed_at TEXT,
  CHECK (status <> 'published' OR (is_demo = 0 AND reference_id IS NOT NULL AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL))
);
CREATE INDEX idx_vacc_species ON vaccination_protocols(species_id, group_id);

-- ---------------------------------------------------------------------
-- Offline full-text search index (FTS4; rebuilt when content changes)
-- Text is stored Arabic-normalised (see src/db/normalize.ts).
-- ---------------------------------------------------------------------
CREATE VIRTUAL TABLE search_index USING fts4(
  entity_type,     -- drug | disease | species | category | toxic_agent | test | emergency_case
  entity_id,
  species_ids,     -- space separated, e.g. "sp_cat sp_dog"
  title,
  body,
  notindexed=entity_type, notindexed=entity_id, notindexed=species_ids,
  tokenize=unicode61
);

-- Publicly visible views: only published records, or clearly-flagged demo data.
-- =====================================================================
-- Schema 3 — Book Center: extra text from additional sources, clinical
-- cases, surgery. Extracted rows always cite a book page.
-- =====================================================================
-- What another source says about a field that already has a value: kept
-- side by side (never overwritten), each with its book, chapter and page.
CREATE TABLE entity_source_notes (
  id            TEXT PRIMARY KEY,
  entity_type   TEXT NOT NULL,
  entity_id     TEXT NOT NULL,
  field         TEXT NOT NULL,
  text_en       TEXT,
  text_ar       TEXT,
  reference_id  TEXT NOT NULL REFERENCES scientific_references(id) ON DELETE RESTRICT,
  page          TEXT,
  chapter       TEXT,
  quote         TEXT,
  created_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  CHECK (text_en IS NOT NULL OR text_ar IS NOT NULL)
);
CREATE INDEX idx_source_notes_entity ON entity_source_notes(entity_type, entity_id);

CREATE TABLE clinical_cases (
  id                 TEXT PRIMARY KEY,
  code               TEXT NOT NULL UNIQUE,
  title_ar           TEXT,
  title_en           TEXT NOT NULL,
  species_id         TEXT NOT NULL REFERENCES species(id) ON DELETE RESTRICT,
  age_text           TEXT,
  sex                TEXT CHECK (sex IS NULL OR sex IN ('male','female','male_neutered','female_spayed','unknown')),
  chief_complaint_ar TEXT, chief_complaint_en TEXT,
  history_ar         TEXT, history_en         TEXT,
  examination_ar     TEXT, examination_en     TEXT,
  diagnosis_ar       TEXT, diagnosis_en       TEXT,
  differentials_ar   TEXT, differentials_en   TEXT,
  treatment_ar       TEXT, treatment_en       TEXT,
  response_ar        TEXT, response_en        TEXT,
  outcome_ar         TEXT, outcome_en         TEXT,
  disease_id         TEXT REFERENCES diseases(id) ON DELETE SET NULL,
  reference_id       TEXT REFERENCES scientific_references(id) ON DELETE RESTRICT,
  reference_page     TEXT,
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),
  reviewed_by      TEXT REFERENCES users(id),
  last_reviewed_at TEXT,
  created_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  CHECK (status <> 'published' OR (is_demo = 0 AND reference_id IS NOT NULL AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL)),
  CHECK (status <> 'extracted' OR (is_demo = 0 AND reference_id IS NOT NULL AND reference_page IS NOT NULL))
);
CREATE INDEX idx_clinical_cases_species ON clinical_cases(species_id);

CREATE TABLE surgical_procedures (
  id                    TEXT PRIMARY KEY,
  code                  TEXT NOT NULL UNIQUE,
  name_ar               TEXT,
  name_en               TEXT NOT NULL,
  indications_ar        TEXT, indications_en        TEXT,
  preparation_ar        TEXT, preparation_en        TEXT,
  anesthesia_ar         TEXT, anesthesia_en         TEXT,
  instruments_ar        TEXT, instruments_en        TEXT,
  steps_ar              TEXT, steps_en              TEXT,
  complications_ar      TEXT, complications_en      TEXT,
  postoperative_care_ar TEXT, postoperative_care_en TEXT,
  reference_id          TEXT REFERENCES scientific_references(id) ON DELETE RESTRICT,
  reference_page        TEXT,
  status           TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','retired','extracted')),
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0,1)),
  reviewed_by      TEXT REFERENCES users(id),
  last_reviewed_at TEXT,
  created_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  CHECK (status <> 'published' OR (is_demo = 0 AND reference_id IS NOT NULL AND reviewed_by IS NOT NULL AND last_reviewed_at IS NOT NULL)),
  CHECK (status <> 'extracted' OR (is_demo = 0 AND reference_id IS NOT NULL AND reference_page IS NOT NULL))
);
CREATE TABLE surgical_procedure_species (
  procedure_id TEXT NOT NULL REFERENCES surgical_procedures(id) ON DELETE CASCADE,
  species_id   TEXT NOT NULL REFERENCES species(id) ON DELETE RESTRICT,
  PRIMARY KEY (procedure_id, species_id)
);

CREATE VIEW v_visible_doses AS
  SELECT * FROM drug_doses WHERE status IN ('published','extracted') OR is_demo = 1;
CREATE VIEW v_visible_drugs AS
  SELECT * FROM drugs WHERE status IN ('published','extracted') OR is_demo = 1;
CREATE VIEW v_visible_diseases AS
  SELECT * FROM diseases WHERE status IN ('published','extracted') OR is_demo = 1;
`;const Pt=/[ؐ-ًؚ-ٰٟۖ-ۭ]/g,Ht=/ـ/g,Kt=/[٠-٩]/g,Bt=/[۰-۹]/g;function xt(i){return i?i.normalize("NFKC").replace(Pt,"").replace(Ht,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(Kt,u=>String(u.charCodeAt(0)-1632)).replace(Bt,u=>String(u.charCodeAt(0)-1776)).toLowerCase():""}function Gt(i){return xt(i).split(/[^\p{L}\p{N}]+/u).filter(u=>u.length>0)}function K(...i){const u=Gt(i.filter(Boolean).join(" ")),d=[];for(const c of u){const N=/^(?:[وبلفك])?ال(.{2,})$/u.exec(c);N&&d.push(N[1])}return[...u,...d].join(" ")}const vn=["roles","users","scientific_references","species","animal_groups","breeds","disease_categories","diseases","disease_species","symptoms","disease_symptoms","differential_diagnoses","drug_categories","drugs","drug_brands","drug_species","drug_formulations","drug_doses","drug_warnings","drug_interactions","drug_interaction_species","diagnostic_tests","reference_ranges","disease_tests","treatment_protocols","protocol_drugs","emergency_drugs","emergency_cases","emergency_case_species","emergency_case_steps","toxic_agents","toxic_agent_species","antidotes","vaccination_protocols","clinical_cases","surgical_procedures","surgical_procedure_species","entity_source_notes","entity_references","record_versions"];class Pe extends Error{constructor(u,d=[]){super(u),this.details=d}}function Xn(i,u){var c;const d=i.exec(`PRAGMA table_info("${u}")`);return new Set((((c=d[0])==null?void 0:c.values)??[]).map(N=>String(N[1])))}function Yt(i,u,d){const c=[];u.format!=="vetref-content"&&c.push("format: not a vetref content package"),u.schema_version!==d&&c.push(`schema_version ${u.schema_version} != app schema ${d}`),(!Number.isInteger(u.content_version)||u.content_version<1)&&c.push("content_version must be a positive integer");const N=new Set(vn);for(const[T,L]of Object.entries(u.tables)){if(!N.has(T)){c.push(`unknown table: ${T}`);continue}if(!Array.isArray(L)){c.push(`${T}: rows must be an array`);continue}const I=Xn(i,T),g=new Set;L.forEach((o,b)=>{for(const h of Object.keys(o))!I.has(h)&&o[h]!==null&&o[h]!==void 0&&c.push(`${T}[${b}]: unknown column "${h}"`);I.has("id")&&typeof o.id=="string"&&(g.has(o.id)&&c.push(`${T}: duplicate id "${o.id}"`),g.add(o.id))})}return c}function Wt(i,u,d){const c=Xn(i,u);for(const N of d){const T=Object.keys(N).filter(I=>N[I]!==void 0&&c.has(I)),L=`INSERT INTO "${u}" (${T.map(I=>`"${I}"`).join(",")}) VALUES (${T.map(()=>"?").join(",")})`;i.run(L,T.map(I=>N[I]))}}function kt(i,u,d,c){const N=new i.Database;N.exec(u),N.exec("PRAGMA foreign_keys = ON;");const T=Yt(N,d,c);if(T.length)throw N.close(),new Pe("Content package failed validation",T);N.exec("BEGIN");try{for(const I of vn){const g=d.tables[I];if(g!=null&&g.length)try{Wt(N,I,g)}catch(o){throw new Pe(`Insert failed in ${I}`,[o.message])}}N.run("INSERT INTO database_versions (version, schema_version, released_at, is_demo, notes_ar, notes_en) VALUES (?,?,?,?,?,?)",[d.content_version,d.schema_version,d.released_at,d.is_demo?1:0,d.notes_ar??null,d.notes_en??null]);const L=N.exec("PRAGMA foreign_key_check");if(L.length&&L[0].values.length)throw new Pe("Foreign key check failed",L[0].values.map(I=>I.join(" | ")));En(N),N.exec("COMMIT")}catch(L){throw N.exec("ROLLBACK"),N.close(),L}return N}function Dn(i,u,d=[]){const c=i.prepare(u);c.bind(d);const N=[];for(;c.step();)N.push(c.getAsObject());return c.free(),N}const qt={species:{type:"species",idOf:i=>i.id},animal_groups:{type:"group",idOf:i=>i.id},disease_categories:{type:"category",idOf:i=>i.id},drugs:{type:"drug",idOf:i=>i.id},drug_brands:{type:"drug",idOf:i=>i.drug_id},drug_species:{type:"drug",idOf:i=>i.drug_id},drug_doses:{type:"drug",idOf:i=>i.drug_id},diseases:{type:"disease",idOf:i=>i.id},disease_species:{type:"disease",idOf:i=>i.disease_id},disease_symptoms:{type:"disease",idOf:i=>i.disease_id},emergency_cases:{type:"emergency_case",idOf:i=>i.id},emergency_case_species:{type:"emergency_case",idOf:i=>i.case_id},toxic_agents:{type:"toxic_agent",idOf:i=>i.id},toxic_agent_species:{type:"toxic_agent",idOf:i=>i.agent_id},clinical_cases:{type:"clinical_case",idOf:i=>i.id},surgical_procedures:{type:"surgery",idOf:i=>i.id},surgical_procedure_species:{type:"surgery",idOf:i=>i.procedure_id}},Vt=new Set(["roles","users","scientific_references","breeds","drug_formulations","drug_warnings","drug_interactions","drug_interaction_species","diagnostic_tests","reference_ranges","disease_tests","treatment_protocols","protocol_drugs","emergency_drugs","emergency_case_steps","antidotes","vaccination_protocols","entity_source_notes","entity_references","record_versions","differential_diagnoses"]);function $t(i,u){const d=new Map;for(const{table:c,row:N}of u){if(Vt.has(c))continue;const T=qt[c],L=T==null?void 0:T.idOf(N);if(!T||typeof L!="string"){En(i);return}d.has(T.type)||d.set(T.type,new Set),d.get(T.type).add(L)}d.size&&En(i,d)}function En(i,u){if(!u)i.exec("DELETE FROM search_index");else{const T=i.prepare("DELETE FROM search_index WHERE entity_type = ? AND entity_id = ?");for(const[L,I]of u)for(const g of I)T.run([L,g]);T.free()}const d=i.prepare("INSERT INTO search_index (entity_type, entity_id, species_ids, title, body) VALUES (?,?,?,?,?)"),c=(T,L,I,g,o)=>d.run([T,L,I,g,o]),N=(T,L,I)=>{if(!u)return Dn(T,L);const g=u.get(I);return g!=null&&g.size?Dn(T,`SELECT * FROM (${L}) WHERE id IN (SELECT value FROM json_each(?))`,[JSON.stringify([...g])]):[]};for(const T of N(i,"SELECT * FROM species WHERE is_active = 1","species"))c("species",T.id,T.id,K(T.name_ar,T.name_en,T.code),K(T.scientific_name));for(const T of N(i,"SELECT * FROM animal_groups","group"))c("group",T.id,T.species_id,K(T.name_ar,T.name_en),"");for(const T of N(i,"SELECT * FROM disease_categories","category"))c("category",T.id,T.species_id,K(T.name_ar,T.name_en),"");for(const T of N(i,`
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
      FROM surgical_procedures p WHERE p.status IN ('published','extracted') OR p.is_demo = 1`,"surgery"))c("surgery",T.id,String(T.sp??""),K(T.name_ar,T.name_en),K(T.indications_ar,T.indications_en,T.steps_ar,T.steps_en));d.free()}const jt={drugs:["prescriber_highlights","pharmacokinetics","overdose","lab_considerations","monitoring","client_info","chemistry","compatibility"].flatMap(i=>[`${i}_ar`,`${i}_en`])};new Set(Object.values(jt).flat());class He extends Error{constructor(u){super(u),this.code=u}}function Zt(i,u){let d;try{d=JSON.parse(new TextDecoder().decode(i))}catch{throw new He("bad_package")}if((d==null?void 0:d.format)!=="vetref-content")throw new He("bad_package");if(d.content_version!==u.content_version||d.schema_version!==u.schema_version)throw new He("version_mismatch");return d}const zt=["search_index","entity_references","entity_source_notes"],Jt=new Set(["id","status","species_id","drug_id","generic_name","common_name_en","name_en","title_en","vaccine_name"]),he=i=>/^[a-z][a-z0-9_]{0,62}$/.test(i),j=(i,u,d=[])=>{const c=i.prepare(u);c.bind(d);const N=[];for(;c.step();)N.push(c.getAsObject());return c.free(),N};function er(i){const u=j(i,"SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'").map(c=>String(c.name)),d=[];for(const c of u){if(!he(c))continue;const N=j(i,`PRAGMA table_info("${c}")`),T=new Map(N.map(I=>[String(I.name),Number(I.notnull)===1||Number(I.pk)>0])),L=N.some(I=>I.name==="id");for(const I of j(i,`PRAGMA foreign_key_list("${c}")`))d.push({child:c,col:String(I.from),parent:String(I.table),notnull:!!T.get(String(I.from)),childHasId:L})}return d}function Fn(i,u,d,c,N=0){if(!d.length||N>6||!he(u))return 0;let T=0;const L=d.map(()=>"?").join(",");for(const I of c.filter(g=>g.parent===u))I.notnull?(I.childHasId&&(T+=Fn(i,I.child,j(i,`SELECT id FROM "${I.child}" WHERE "${I.col}" IN (${L})`,d).map(g=>String(g.id)),c,N+1)),i.run(`DELETE FROM "${I.child}" WHERE "${I.col}" IN (${L})`,d),T+=i.getRowsModified()):i.run(`UPDATE "${I.child}" SET "${I.col}" = NULL WHERE "${I.col}" IN (${L})`,d);for(const I of zt)try{i.run(`DELETE FROM "${I}" WHERE entity_id IN (${L})`,d)}catch{}return i.run(`DELETE FROM "${u}" WHERE id IN (${L})`,d),T+=i.getRowsModified(),T}function Mn(i,u){const d=u.filter(T=>!T.undone&&he(T.table_name));if(!d.length)return 0;const c=er(i);let N=0;i.exec("PRAGMA foreign_keys = OFF;");try{i.exec("BEGIN");for(const T of d)if(j(i,"SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?",[T.table_name]).length)if(T.field){if(!he(T.field)||Jt.has(T.field))continue;const L=j(i,`PRAGMA table_info("${T.table_name}")`).find(I=>I.name===T.field);if(!L||Number(L.notnull)===1)continue;i.run(`UPDATE "${T.table_name}" SET "${T.field}" = NULL WHERE id = ? AND "${T.field}" IS NOT NULL`,[T.row_id]),N+=i.getRowsModified()}else N+=Fn(i,T.table_name,[T.row_id],c);i.exec("COMMIT")}catch(T){throw i.exec("ROLLBACK"),T}finally{i.exec("PRAGMA foreign_keys = ON;")}return N}function nr(i){const u=j(i,"SELECT is_demo FROM database_versions ORDER BY version DESC LIMIT 1")[0];if(!u||Number(u.is_demo)===1)return 0;const d=j(i,"SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'").map(o=>String(o.name)).filter(he),c=new Map(d.map(o=>[o,new Set(j(i,`PRAGMA foreign_key_list("${o}")`).map(b=>String(b.table)).filter(b=>b!==o))])),N=[],T=new Set(d);for(;T.size;){const o=[...T].filter(h=>![...T].some(B=>{var P;return B!==h&&((P=c.get(B))==null?void 0:P.has(h))})),b=o.length?o:[...T];for(const h of b)N.push(h),T.delete(h);if(!o.length)break}const L=[],I=[];for(const o of N){const b=j(i,`PRAGMA table_info("${o}")`).map(h=>String(h.name));if(b.includes("is_demo"))if(b.includes("id"))for(const h of j(i,`SELECT id FROM "${o}" WHERE is_demo = 1`))L.push({id:0,table_name:o,row_id:String(h.id)});else I.push(o)}let g=L.length?Mn(i,L):0;for(const o of I)i.run(`DELETE FROM "${o}" WHERE is_demo = 1`),g+=i.getRowsModified();return g}const Pn="held_wrong_dose:",tr=[{id:"x_dose_7802a39838fb70",min:.005,max:null,unit:"mg/kg",route:"PO",why:"the quoted text gives this value for digoxin, not diltiazem"},{id:"x_dose_e8368591c415d0",min:12,max:36,unit:"mg/kg",route:"IV",why:"the quoted text gives this value as the total cumulative dose, not one dose"},{id:"x_dose_89e2638b445b81",min:4,max:8,unit:"mg/kg",route:"IV",why:"the quoted text gives this value as the total cumulative dose, not one dose"},{id:"x_dose_4e66d33ea2d788",min:.05,max:null,unit:"mg/kg",route:"IM",why:"the quoted text gives this value by mouth, for cats"}];function rr(i){let u=0;for(const d of tr){const c="dose_min = ? AND dose_max IS ? AND dose_unit = ? AND route = ?",N=[d.min,d.max,d.unit,d.route];i.run(`UPDATE drug_doses SET needs_review = 1, review_note = ? WHERE id = ? AND needs_review = 0 AND ${c}`,[`${Pn} ${d.why}`,d.id,...N]),u+=i.getRowsModified(),i.run(`UPDATE drug_doses SET needs_review = 0, review_note = NULL WHERE id = ? AND needs_review = 1 AND review_note LIKE ? AND NOT (${c})`,[d.id,`${Pn}%`,...N]),u+=i.getRowsModified()}return u}const Hn=i=>/^[a-z][a-z0-9_]{0,62}$/.test(i),Kn=(i,u,d=[])=>{const c=i.prepare(u);c.bind(d);const N=[];for(;c.step();)N.push(c.getAsObject());return c.free(),N};function ir(i,u){var T;const d=Er(u);if(!d.length)return 0;let c=0;const N=[];i.exec("PRAGMA foreign_keys = ON;"),i.exec("BEGIN");try{for(const L of d){const I=Kn(i,`PRAGMA table_info("${L.table_name}")`);if(!I.length)continue;const g=new Set(I.map(h=>String(h.name))),o=I.filter(h=>Number(h.pk)>0).sort((h,B)=>Number(h.pk)-Number(B.pk)).map(h=>String(h.name)),b={};for(const[h,B]of Object.entries(L.row_data))g.has(h)&&Hn(h)&&(b[h]=B===void 0?null:B);if(!(!o.length||o.some(h=>b[h]===void 0||b[h]===null))){i.exec("SAVEPOINT up");try{(T=L.reviewer)!=null&&T.id&&g.has("reviewed_by")&&b.reviewed_by===L.reviewer.id&&i.run("INSERT OR IGNORE INTO users (id, email, display_name, role_id) VALUES (?, ?, ?, 'medical_reviewer')",[L.reviewer.id,`${L.reviewer.id}@users.local`,L.reviewer.display_name||L.reviewer.id]);const h=o.map(W=>`"${W}" = ?`).join(" AND "),B=Kn(i,`SELECT * FROM "${L.table_name}" WHERE ${h}`,o.map(W=>b[W]))[0],P=Object.keys(b);if(B){const W=P.filter($=>!o.includes($)&&JSON.stringify(B[$]??null)!==JSON.stringify(b[$]??null));W.length&&(i.run(`UPDATE "${L.table_name}" SET ${W.map($=>`"${$}" = ?`).join(", ")} WHERE ${h}`,[...W.map($=>b[$]),...o.map($=>b[$])]),c++,N.push({table:L.table_name,row:{...B,...b}}))}else i.run(`INSERT INTO "${L.table_name}" (${P.map(W=>`"${W}"`).join(",")}) VALUES (${P.map(()=>"?").join(",")})`,P.map(W=>b[W])),c++,N.push({table:L.table_name,row:b});i.exec("RELEASE up")}catch(h){i.exec("ROLLBACK TO up"),i.exec("RELEASE up"),console.warn("upsert skipped",L.table_name,L.row_key,h.message)}}}i.exec("COMMIT")}catch(L){throw i.exec("ROLLBACK"),L}if(c)try{$t(i,N)}catch(L){console.warn("search index",L)}return c}function Er(i){const u=i.filter(c=>!c.undone&&Hn(c.table_name)&&c.row_data&&typeof c.row_data=="object").sort((c,N)=>(c.id??Number.MAX_SAFE_INTEGER)-(N.id??Number.MAX_SAFE_INTEGER)),d=new Map;return u.forEach((c,N)=>{const T=c.row_key?`${c.table_name}\0${c.row_key}`:`${N}`,L=d.get(T);L&&d.delete(T),d.set(T,L?{...c,row_data:{...L.row_data,...c.row_data}}:c)}),[...d.values()]}const sr=i=>/^[a-z][a-z0-9_]{0,62}$/.test(i),sn=(i,u,d=[])=>{const c=i.prepare(u);c.bind(d);const N=[];for(;c.step();)N.push(c.getAsObject());return c.free(),N},Tr=(i,u)=>new Set(sn(i,`PRAGMA table_info("${u}")`).map(d=>String(d.name))),Tn=(i,u)=>sn(i,"SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?",[u]).length>0,Ke="scientific_references";function _r(i,u,d,c,N){if(!Tn(i,Ke))return 0;const T=JSON.stringify(u.filter(L=>typeof L=="string"));return d?i.run(`UPDATE ${Ke} SET is_verified = 0, verified_by = NULL, verified_at = NULL
             WHERE id IN (SELECT value FROM json_each(?)) AND is_verified = 1 AND verified_by = ? AND verified_at = ?`,[T,c,N]):i.run(`UPDATE ${Ke} SET is_verified = 1, verified_by = ?, verified_at = ?
             WHERE id IN (SELECT value FROM json_each(?)) AND is_verified = 0 AND is_demo = 0`,[c,N,T]),i.getRowsModified()}function or(i,u){var N,T;const d=u.filter(L=>L&&L.rows&&typeof L.rows=="object").sort((L,I)=>L.id-I.id);if(!d.length)return 0;let c=0;i.exec("BEGIN");try{for(const L of d){const I=L.verified_at,g=((N=L.reviewer)==null?void 0:N.id)||"u_ali_kareem";!L.undone&&Tn(i,"users")&&i.run("INSERT OR IGNORE INTO users (id, email, display_name, role_id) VALUES (?, ?, ?, 'medical_reviewer')",[g,`${g}@users.local`,((T=L.reviewer)==null?void 0:T.display_name)||g]);for(const[o,b]of Object.entries(L.rows)){if(!sr(o)||!Array.isArray(b)||!Tn(i,o))continue;if(o===Ke){c+=_r(i,b,!!L.undone,g,I);continue}const h=Tr(i,o);if(!h.has("status")||!h.has("reviewed_by")||!h.has("last_reviewed_at")||!L.undone&&!h.has("is_demo"))continue;const B=sn(i,L.undone?`SELECT id FROM "${o}" WHERE id IN (SELECT value FROM json_each(?)) AND status = 'published' AND reviewed_by = ? AND last_reviewed_at = ?`:`SELECT id FROM "${o}" WHERE id IN (SELECT value FROM json_each(?)) AND status = 'extracted' AND is_demo = 0`,L.undone?[JSON.stringify(b.filter(P=>typeof P=="string")),g,I]:[JSON.stringify(b.filter(P=>typeof P=="string"))]).map(P=>String(P.id));for(const P of B){i.exec("SAVEPOINT v");try{L.undone?i.run(`UPDATE "${o}" SET status = 'extracted', reviewed_by = NULL, last_reviewed_at = NULL
                       WHERE id = ? AND status = 'published' AND reviewed_by = ? AND last_reviewed_at = ?`,[P,g,I]):i.run(`UPDATE "${o}" SET status = 'published', reviewed_by = ?, last_reviewed_at = ? WHERE id = ? AND status = 'extracted' AND is_demo = 0`,[g,I,P]),c+=i.getRowsModified(),i.exec("RELEASE v")}catch{i.exec("ROLLBACK TO v"),i.exec("RELEASE v")}}}}i.exec("COMMIT")}catch(L){throw i.exec("ROLLBACK"),L}return c}const ar=4;function cr(i){const u=JSON.stringify([ar,i.upserts,i.verifications,i.deletions]);let d=2166136261;for(let c=0;c<u.length;c++)d^=u.charCodeAt(c),d=Math.imul(d,16777619);return d>>>1||1}function dr(i){var u;try{return Number(((u=i.exec("PRAGMA user_version")[0])==null?void 0:u.values[0][0])??0)}catch{return 0}}function Lr(i,u){const d=cr(u);if(dr(i)===d)return 0;let c=0;try{c+=nr(i)}catch(N){console.warn("sample records",N)}try{c+=ir(i,u.upserts)}catch(N){console.warn("published records",N)}try{c+=or(i,u.verifications)}catch(N){console.warn("verifications",N)}try{c+=rr(i)}catch(N){console.warn("held doses",N)}try{c+=Mn(i,u.deletions)}catch(N){console.warn("deletions",N)}try{i.exec(`PRAGMA user_version = ${d}`)}catch{}return c}const _n=(i,u=[])=>self.postMessage(i,u);self.onmessage=async i=>{const{bytes:u,expected:d,schemaVersion:c,lists:N}=i.data;let T;try{T=await Dt({locateFile:()=>new URL(Ft,self.location.href).href})}catch(L){_n({ok:!1,invalid:!1,name:"engine",message:String((L==null?void 0:L.message)??L)});return}try{const L=kt(T,Mt,Zt(u,d),c);Lr(L,N);const I=L.export();L.close(),_n({ok:!0,out:I},[I.buffer])}catch(L){const I=L;_n({ok:!1,invalid:!0,name:L instanceof Pe?"ContentPackageError":L instanceof He?"UpdateError":"Error",message:String((I==null?void 0:I.message)??L),details:I==null?void 0:I.details})}}})();
